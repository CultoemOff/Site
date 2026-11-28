"use server";

import { COUNTRIES } from "@/config/countries";
import { getPayloadClient } from "@/lib/cms";
import {
  DOWNLOAD_NOTICE_TEXT,
  LEAD_CONSENT_TEXT,
  onlyDigits,
  validateDownloadLead,
  validateLead,
  type DownloadEventInput,
  type DownloadLeadInput,
  type DownloadLeadResult,
  type LeadErrors,
  type LeadInput,
} from "@/lib/leads";

export type LeadResult = { ok: true } | { ok: false; errors: LeadErrors };

/** Recebe o cadastro (download ou lista de espera), valida o formato e salva em admin → Contatos → Cadastros. */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  const country = COUNTRIES.find((c) => c.iso === input.countryIso);
  if (!country) return { ok: false, errors: { phone: "Escolha o país." } };
  const data: LeadInput = { ...input, dial: country.dial, source: String(input.source || "").slice(0, 60) };

  const errors = validateLead(data);
  if (Object.keys(errors).length) return { ok: false, errors };

  const phone = onlyDigits(data.phone);
  const payload = await getPayloadClient();
  if (!payload) {
    // sem banco configurado (ex.: desenvolvimento): libera o download mesmo assim
    console.warn("[leads] Banco não configurado; cadastro não foi salvo.");
    return { ok: true };
  }
  try {
    await payload.create({
      collection: "leads",
      overrideAccess: true,
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        country: country.iso,
        dial: country.dial,
        phone,
        phoneFull: `+${country.dial}${phone}`,
        source: data.source,
        consent: { accepted: true, text: LEAD_CONSENT_TEXT, at: new Date().toISOString() },
      },
    });
    return { ok: true };
  } catch (err) {
    console.error("[leads] Erro ao salvar cadastro:", err);
    return { ok: false, errors: { form: "Não foi possível concluir agora. Tente de novo em instantes." } };
  }
}


/** Cadastro do download de software (nome, e-mail e igreja opcional). Salva em admin → Cadastros. */
export async function submitDownloadLead(input: DownloadLeadInput): Promise<DownloadLeadResult> {
  const data: DownloadLeadInput = {
    name: String(input.name ?? ""),
    email: String(input.email ?? ""),
    church: String(input.church ?? ""),
    country: String(input.country ?? ""),
    state: String(input.state ?? ""),
    source: String(input.source || "").slice(0, 60),
  };
  if (!COUNTRIES.some((c) => c.iso === data.country)) return { ok: false, errors: { country: "Escolha o país." } };
  if (data.country !== "BR") data.state = "";
  const errors = validateDownloadLead(data);
  if (Object.keys(errors).length) return { ok: false, errors };

  const payload = await getPayloadClient();
  if (!payload) {
    // sem banco configurado (ex.: desenvolvimento): libera o download mesmo assim
    console.warn("[leads] Banco não configurado; cadastro não foi salvo.");
    return { ok: true };
  }
  try {
    const token = crypto.randomUUID();
    const doc = await payload.create({
      collection: "leads",
      overrideAccess: true,
      data: {
        downloadToken: token,
        downloadsCount: 0,
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        church: data.church.trim() || undefined,
        country: data.country,
        state: data.state || undefined,
        source: data.source,
        consent: { accepted: true, text: DOWNLOAD_NOTICE_TEXT, at: new Date().toISOString() },
      },
    });
    return { ok: true, lead: { id: String(doc.id), token } };
  } catch (err) {
    console.error("[leads] Erro ao salvar cadastro:", err);
    return { ok: false, errors: { form: "Não foi possível concluir agora. Tente de novo em instantes." } };
  }
}

/**
 * Registra o clique em "Baixar" (qual software, sistema e quando) no cadastro da pessoa.
 * Só aceita com a chave entregue no cadastro (guardada no navegador dela). Guarda os últimos 50 downloads.
 */
export async function registerDownload(input: DownloadEventInput): Promise<{ ok: boolean }> {
  const id = String(input?.id ?? "").slice(0, 64);
  const token = String(input?.token ?? "");
  const software = String(input?.software ?? "").slice(0, 60);
  const platform = input?.platform === "mac" ? "mac" : "windows";
  if (!id || token.length < 20 || !software) return { ok: false };
  const payload = await getPayloadClient();
  if (!payload) return { ok: true };
  try {
    const lead = (await payload.findByID({ collection: "leads", id, depth: 0, overrideAccess: true, showHiddenFields: true })) as unknown as {
      downloadToken?: string;
      downloads?: { software?: string; platform?: string; at?: string }[];
    } | null;
    if (!lead || !lead.downloadToken || lead.downloadToken !== token) return { ok: false };
    const at = new Date().toISOString();
    const previous = (lead.downloads ?? []).map(({ software: s, platform: p, at: a }) => ({ software: s, platform: p, at: a }));
    const downloads = [...previous, { software, platform, at }].slice(-50);
    await payload.update({
      collection: "leads",
      id,
      overrideAccess: true,
      data: { downloads, downloadsCount: downloads.length, lastDownloadAt: at } as never,
    });
    return { ok: true };
  } catch (err) {
    console.error("[leads] Erro ao registrar download:", err);
    return { ok: false };
  }
}
