const API_BASE = "/api";

async function parseErrorResponse(res) {
  let detail = `Request failed (${res.status})`;
  try {
    const data = await res.json();
    if (data?.detail) {
      detail = typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail);
    }
  } catch {
    // Keep fallback status text
  }
  const err = new Error(detail);
  err.status = res.status;
  return err;
}

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw await parseErrorResponse(res);
  return res.json();
}

export async function fetchOfficialResources() {
  const res = await fetch(`${API_BASE}/rights/resources`);
  if (!res.ok) throw await parseErrorResponse(res);
  return res.json();
}

export async function analyzeDispute(formValues, files) {
  const body = new FormData();
  body.append("complaint_text", formValues.complaintText);
  body.append("purchase_channel", formValues.purchaseChannel);
  body.append("language", formValues.language);
  body.append("tone", formValues.tone);
  body.append("product_hint", formValues.productHint || "");
  body.append("company_hint", formValues.companyHint || "");
  body.append("purchase_date_hint", formValues.purchaseDateHint || "");
  body.append("order_id_hint", formValues.orderIdHint || "");
  body.append("desired_outcome", formValues.desiredOutcome || "");
  body.append("consumer_name", formValues.consumerName || "[Your Full Name]");
  body.append("consumer_contact", formValues.consumerContact || "[Your Phone / Email]");
  body.append("consumer_address", formValues.consumerAddress || "[Your City / Address]");

  for (const file of files) {
    body.append("files", file);
  }

  const res = await fetch(`${API_BASE}/analyze`, {
    method: "POST",
    body,
  });

  if (!res.ok) throw await parseErrorResponse(res);
  return res.json();
}

export async function regenerateLetter(payload) {
  const res = await fetch(`${API_BASE}/generate-letter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await parseErrorResponse(res);
  return res.json();
}

export async function translateAnalysis(analysis, targetLanguage) {
  const res = await fetch(`${API_BASE}/translate-analysis`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      analysis,
      target_language: targetLanguage,
    }),
  });
  if (!res.ok) throw await parseErrorResponse(res);
  return res.json();
}

export async function askRightsAssistant(payload) {
  const res = await fetch(`${API_BASE}/rights-assistant`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await parseErrorResponse(res);
  return res.json();
}
