import { compute } from "./calculators";

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function qs(root, selector) {
  return root.querySelector(selector);
}

function qsa(root, selector) {
  return Array.from(root.querySelectorAll(selector));
}

function formatCurrency(currency, value) {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: value < 1 ? 6 : 2
  });
  return formatter.format(value);
}

function formatNumber(value) {
  const formatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 6 });
  return formatter.format(value);
}

function formatPercent(value) {
  const formatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });
  return `${formatter.format(value)}%`;
}

function readInputs(form) {
  const inputs = {};
  for (const element of Array.from(form.elements)) {
    if (
      !(
        element instanceof HTMLInputElement ||
        element instanceof HTMLSelectElement ||
        element instanceof HTMLTextAreaElement
      )
    )
      continue;
    const name = element.name;
    if (!name) continue;
    inputs[name] = element.value;
  }
  return inputs;
}

function formatInputValue(value) {
  const rounded = Math.round(value * 1000000) / 1000000;
  return String(rounded);
}

function setInputsFromQuery(form) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of params.entries()) {
    const el = form.elements.namedItem(key);
    if (el instanceof HTMLSelectElement) {
      if (Array.from(el.options).some(option => option.value === value)) el.value = value;
    } else if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      el.value = value;
    }
  }
}

function buildShareUrl(form) {
  const url = new URL(window.location.href);
  const params = new URLSearchParams();
  for (const element of Array.from(form.elements)) {
    if (!(element instanceof HTMLInputElement || element instanceof HTMLSelectElement)) continue;
    if (!element.name) continue;
    params.set(element.name, element.value);
  }
  url.search = params.toString();
  url.hash = "";
  return url.toString();
}

function resetToDefaults(form) {
  for (const element of Array.from(form.elements)) {
    if (!(element instanceof HTMLInputElement || element instanceof HTMLSelectElement)) continue;
    const defaultValue = element.getAttribute("data-default");
    if (defaultValue == null) continue;
    element.value = defaultValue;
  }
}

function getPresets(root) {
  const script = root.querySelector("script[data-presets]");
  if (!script) return [];
  try {
    const text = script.textContent ?? "[]";
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function applyPreset(form, preset) {
  for (const [name, value] of Object.entries(preset.values)) {
    const el = form.elements.namedItem(name);
    if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
      el.value = value;
    }
  }
}

function escapeCsv(value) {
  const normalized = String(value ?? "")
    .replace(/\r?\n/g, " ")
    .trim();
  if (/[",]/.test(normalized)) return `"${normalized.replace(/"/g, '""')}"`;
  return normalized;
}

function downloadCsv(filename, csv) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function buildCsvReport(root, form) {
  const inputs = readInputs(form);
  const lines = [];
  lines.push("Section,Field,Value");

  for (const [name, value] of Object.entries(inputs)) {
    const labelText =
      (root.querySelector(`label[for=\"${CSS.escape(name)}\"]`)?.textContent ?? name).trim() || name;
    lines.push(["Inputs", labelText, value].map(escapeCsv).join(","));
  }

  for (const row of qsa(root, "[data-output]")) {
    const label = (qs(row, ".label")?.textContent ?? row.getAttribute("data-output") ?? "").trim();
    const value = (qs(row, "[data-output-value]")?.textContent ?? "").trim();
    lines.push(["Outputs", label, value].map(escapeCsv).join(","));
  }

  return lines.join("\n");
}

function renderOutputs(root, currency, result) {
  const outputRows = qsa(root, "[data-output]");
  const numericOutputs = [];

  for (const row of outputRows) {
    const outputName = row.getAttribute("data-output");
    const format = row.getAttribute("data-format") ?? "text";
    const valueEl = qs(row, "[data-output-value]");
    if (!outputName || !valueEl) continue;

    const value = result[outputName];
    if (typeof value === "number" && Number.isFinite(value)) {
      numericOutputs.push({ name: outputName, value, format });
    }

    if (typeof value === "number") {
      if (format === "currency") valueEl.textContent = formatCurrency(currency, value);
      else if (format === "percent") valueEl.textContent = formatPercent(value);
      else valueEl.textContent = formatNumber(value);
    } else {
      valueEl.textContent = value == null ? "" : String(value);
    }
  }

  if (numericOutputs.length > 0) {
    const minValue = Math.min(...numericOutputs.map((o) => o.value));
    const maxValue = Math.max(...numericOutputs.map((o) => o.value));
    const span = maxValue - minValue || 1;

    for (const output of numericOutputs) {
      const row = qs(root, `[data-sparkline=\"${CSS.escape(output.name)}\"]`);
      if (!row) continue;
      const bar = qs(row, "[data-sparkline-bar]");
      const label = qs(row, "[data-sparkline-label]");
      const pct = ((output.value - minValue) / span) * 100;
      if (bar) bar.style.width = `${Math.max(6, Math.min(100, pct))}%`;
      if (label) label.textContent = formatValue(output.format, currency, output.value);
    }
  }
}

function renderInsights(root, slug, inputs, result) {
  const container = qs(root, "[data-insights]");
  if (!container) return;

  const insights = [];
  const targetMargin = toNumber(inputs.targetGrossMarginPct);
  const grossMargin = typeof result.grossMarginPct === "number" ? result.grossMarginPct : null;
  const monthlyCost = typeof result.monthlyCost === "number" ? result.monthlyCost : null;
  const recommendedPrice =
    typeof result.recommendedMonthlyPrice === "number" ? result.recommendedMonthlyPrice : null;
  const paybackMonths = typeof result.paybackMonths === "number" ? result.paybackMonths : null;
  const targetPayback = toNumber(inputs.targetPaybackMonths);
  const ltvToCac = typeof result.ltvToCac === "number" ? result.ltvToCac : null;

  if (grossMargin != null && targetMargin > 0) {
    const delta = grossMargin - targetMargin;
    if (delta < -0.5) {
      insights.push({
        level: "warn",
        text: `Gross margin is ${formatNumber(grossMargin)}% which is below target by ${formatSignedNumber(delta)}%.`
      });
    } else {
      insights.push({
        level: "good",
        text: `Gross margin is ${formatNumber(grossMargin)}% and meets the target of ${formatNumber(targetMargin)}%.`
      });
    }
  }

  if (monthlyCost != null && recommendedPrice != null && recommendedPrice > 0) {
    const margin = ((recommendedPrice - monthlyCost) / recommendedPrice) * 100;
    if (margin < 50) {
      insights.push({
        level: "warn",
        text: `The modeled margin is ${formatNumber(margin)}%. Whether that is sufficient depends on your cost definitions and margin policy.`
      });
    }
  }

  if (paybackMonths != null && targetPayback > 0) {
    if (paybackMonths > targetPayback) {
      insights.push({
        level: "warn",
        text: `Payback is ${formatNumber(paybackMonths)} months vs target ${formatNumber(targetPayback)}.`
      });
    } else {
      insights.push({
        level: "good",
        text: `Payback is ${formatNumber(paybackMonths)} months and meets the target.`
      });
    }
  }

  if (ltvToCac != null && ltvToCac > 0) {
    if (ltvToCac < 2) {
      insights.push({
        level: "warn",
        text: `Modeled LTV:CAC is ${formatNumber(ltvToCac)}. This ratio uses constant churn and does not validate acquisition quality or cash payback.`
      });
    } else if (ltvToCac >= 3) {
      insights.push({
        level: "good",
        text: `Modeled LTV:CAC is ${formatNumber(ltvToCac)}. A higher ratio can still hide long payback, cohort changes, or optimistic churn assumptions.`
      });
    } else {
      insights.push({
        level: "note",
        text: `Modeled LTV:CAC is ${formatNumber(ltvToCac)}. Review cash payback and actual cohort retention separately.`
      });
    }
  }

  const section = qs(root, "[data-insights-section]");
  if (section) section.hidden = insights.length === 0;

  container.innerHTML = "";
  for (const insight of insights) {
    const item = document.createElement("div");
    item.className = "insight";
    item.dataset.level = insight.level;
    item.textContent = insight.text;
    container.appendChild(item);
  }
}

function formatValue(format, currency, value) {
  if (typeof value !== "number") return value == null ? "" : String(value);
  if (!Number.isFinite(value)) return "Outside numeric range";
  if (format === "currency") return formatCurrency(currency, value);
  if (format === "percent") return formatPercent(value);
  if (format === "number") return formatNumber(value);
  return String(value);
}

function formatSignedNumber(value) {
  if (!Number.isFinite(value)) return "0";
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${formatNumber(Math.abs(value))}`;
}

function getCompareKey(slug) {
  return `pn_compare_${slug}`;
}

function loadBaseline(slug) {
  try {
    const raw = localStorage.getItem(getCompareKey(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.inputs) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveBaseline(slug, inputs) {
  const payload = { savedAt: Date.now(), inputs };
  try {
    localStorage.setItem(getCompareKey(slug), JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

function clearBaseline(slug) {
  try {
    localStorage.removeItem(getCompareKey(slug));
  } catch {
    return;
  }
}

function renderCompare(root, slug, inputs) {
  const baseline = loadBaseline(slug);
  const note = qs(root, "[data-compare-note]");
  if (baseline?.inputs?.currency && baseline.inputs.currency !== inputs.currency) {
    if (note) note.textContent = "The saved baseline uses a different currency. Save a new baseline to compare; no currency conversion is performed.";
    for (const row of qsa(root, "[data-compare-output]")) {
      qs(row, "[data-compare-baseline]").textContent = "—";
      qs(row, "[data-compare-delta]").textContent = "—";
    }
    return;
  }
  if (!baseline || !baseline.inputs) {
    if (note) note.textContent = "Save a baseline to see deltas for every output.";
    for (const row of qsa(root, "[data-compare-output]")) {
      const baseEl = qs(row, "[data-compare-baseline]");
      const deltaEl = qs(row, "[data-compare-delta]");
      if (baseEl) baseEl.textContent = "-";
      if (deltaEl) deltaEl.textContent = "-";
    }
    return;
  }

  if (note) {
    const stamp = new Date(baseline.savedAt);
    note.textContent = `Baseline saved ${stamp.toLocaleString()}.`;
  }

  const baselineResult = compute(slug, baseline.inputs);
  const currentResult = compute(slug, inputs);
  const currency = inputs.currency || "USD";

  for (const row of qsa(root, "[data-compare-output]")) {
    const outputName = row.getAttribute("data-compare-output");
    const format = row.getAttribute("data-format") ?? "text";
    const baseEl = qs(row, "[data-compare-baseline]");
    const deltaEl = qs(row, "[data-compare-delta]");
    if (!outputName || !baseEl || !deltaEl) continue;

    const baseVal = baselineResult[outputName];
    const currentVal = currentResult[outputName];
    baseEl.textContent = formatValue(format, currency, baseVal);

    if (typeof baseVal === "number" && typeof currentVal === "number") {
      const delta = currentVal - baseVal;
      const sign = delta > 0 ? "+" : delta < 0 ? "-" : "";
      deltaEl.textContent = `${sign}${formatValue(format, currency, Math.abs(delta))}`;
      deltaEl.dataset.delta = delta > 0 ? "up" : delta < 0 ? "down" : "flat";
    } else {
      deltaEl.textContent = "-";
      deltaEl.dataset.delta = "flat";
    }
  }
}

function renderSensitivity(root, slug, inputs) {
  const inputSelect = qs(root, "select[data-sensitivity-input]");
  const rangeSelect = qs(root, "select[data-sensitivity-range]");
  if (!(inputSelect instanceof HTMLSelectElement) || !(rangeSelect instanceof HTMLSelectElement)) return;

  const targetName = inputSelect.value;
  const deltaPct = Math.max(0, toNumber(rangeSelect.value));
  const delta = deltaPct / 100;
  const baseValueRaw = inputs[targetName];
  const baseValue = toNumber(baseValueRaw);
  const field = root.querySelector(`form [name="${CSS.escape(targetName)}"]`);
  const maximum = field instanceof HTMLInputElement && field.max !== "" ? Number(field.max) : Infinity;
  const lowValue = Math.min(maximum, Math.max(0, baseValue * (1 - delta)));
  const highValue = Math.min(maximum, Math.max(0, baseValue * (1 + delta)));

  const lowInputs = { ...inputs, [targetName]: String(lowValue) };
  const highInputs = { ...inputs, [targetName]: String(highValue) };

  const currency = inputs.currency || "USD";
  const baseResult = compute(slug, inputs);
  const lowResult = compute(slug, lowInputs);
  const highResult = compute(slug, highInputs);

  const note = qs(root, "[data-sensitivity-note]");
  if (note) {
    const label = inputSelect.options[inputSelect.selectedIndex]?.textContent ?? targetName;
    note.textContent = `${label}: low ${formatNumber(lowValue)}, base ${formatNumber(baseValue)}, high ${formatNumber(highValue)} (±${deltaPct}%, within the field limits).`;
  }

  for (const row of qsa(root, "[data-sensitivity-output]")) {
    const outputName = row.getAttribute("data-sensitivity-output");
    const format = row.getAttribute("data-format") ?? "text";
    const lowEl = qs(row, "[data-sensitivity-low]");
    const baseEl = qs(row, "[data-sensitivity-base]");
    const highEl = qs(row, "[data-sensitivity-high]");
    if (!outputName || !lowEl || !baseEl || !highEl) continue;

    lowEl.textContent = formatValue(format, currency, lowResult[outputName]);
    baseEl.textContent = formatValue(format, currency, baseResult[outputName]);
    highEl.textContent = formatValue(format, currency, highResult[outputName]);
  }
}

function setupToolPage(root) {
  const slug = root.getAttribute("data-tool");
  if (!slug) return;

  const form = qs(root, "form[data-tool-form]");
  if (!(form instanceof HTMLFormElement)) return;

  setInputsFromQuery(form);

  const shareLinkEl = qs(root, "[data-share-link]");
  const copyBtn = qs(root, "button[data-copy-share]");
  const resetBtn = qs(root, "button[data-reset]");
  const presetSelect = root.querySelector("select[data-presets-select]");
  const downloadBtn = qs(root, "button[data-download-csv]");
  const compareSaveBtn = qs(root, "button[data-compare-save]");
  const compareClearBtn = qs(root, "button[data-compare-clear]");
  const sensitivityInput = qs(root, "select[data-sensitivity-input]");
  const sensitivityRange = qs(root, "select[data-sensitivity-range]");
  const error = qs(root, "[data-tool-error]");
  const status = qs(root, "[data-tool-status]");
  let resultValid = true;

  const clearInvalid = () => {
    renderOutputs(root, "USD", Object.fromEntries(qsa(root, "[data-output]").map(row => [row.dataset.output, "—"])));
    for (const el of qsa(root, "[data-compare-baseline], [data-compare-delta], [data-sensitivity-low], [data-sensitivity-base], [data-sensitivity-high]")) el.textContent = "—";
    const insights = qs(root, "[data-insights-section]");
    if (insights) insights.hidden = true;
    if (shareLinkEl) shareLinkEl.value = "";
  };

  const recompute = () => {
    const inputs = readInputs(form);
    const fields = qsa(form, "input[type=number]");
    resultValid = fields.every(field => field.validity.valid && Number.isFinite(Number(field.value)));
    for (const field of fields) field.setAttribute("aria-invalid", String(!field.validity.valid));
    const currency = inputs.currency || "USD";
    const result = compute(slug, inputs);
    resultValid = resultValid && Object.values(result).every(value => typeof value !== "number" || Number.isFinite(value));
    if (error) { error.hidden = resultValid; error.textContent = "Enter a value in every field, within the stated limits. Use smaller values if the calculation exceeds the supported numeric range."; }
    for (const button of [downloadBtn, copyBtn, compareSaveBtn]) if (button) button.disabled = !resultValid;
    if (!resultValid) { clearInvalid(); return; }
    renderOutputs(root, currency, result);
    renderInsights(root, slug, inputs, result);
    renderCompare(root, slug, inputs);
    renderSensitivity(root, slug, inputs);
    if (shareLinkEl) {
      const shareUrl = buildShareUrl(form);
      if (shareLinkEl instanceof HTMLInputElement || shareLinkEl instanceof HTMLTextAreaElement) {
        shareLinkEl.value = shareUrl;
      } else {
        shareLinkEl.textContent = shareUrl;
      }
    }
  };

  form.addEventListener("input", recompute);
  form.addEventListener("change", recompute);
  form.addEventListener("submit", event => event.preventDefault());
  recompute();

  if (resetBtn instanceof HTMLButtonElement) {
    resetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      resetToDefaults(form);
      if (presetSelect instanceof HTMLSelectElement) presetSelect.value = "";
      recompute();
    });
  }

  if (presetSelect instanceof HTMLSelectElement) {
    const presets = getPresets(root);
    presetSelect.addEventListener("change", () => {
      const selected = presetSelect.value;
      const preset = presets.find((p) => p.label === selected);
      if (!preset) return;
      applyPreset(form, preset);
      recompute();
    });
  }

  if (downloadBtn instanceof HTMLButtonElement) {
    downloadBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (!resultValid) return;
      const csv = buildCsvReport(root, form);
      downloadCsv(`${slug}.csv`, csv);
    });
  }

  if (copyBtn instanceof HTMLButtonElement) {
    copyBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      if (!resultValid) return;
      const shareUrl = buildShareUrl(form);
      try {
        await navigator.clipboard.writeText(shareUrl);
        copyBtn.textContent = "Copied";
        if (status) status.textContent = "Share link copied.";
      } catch {
        window.prompt("Copy this link:", shareUrl);
      } finally {
        window.setTimeout(() => {
          copyBtn.textContent = "Copy link";
        }, 1200);
      }
    });
  }

  if (compareSaveBtn instanceof HTMLButtonElement) {
    compareSaveBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (!resultValid) return;
      const inputs = readInputs(form);
      const saved = saveBaseline(slug, inputs);
      renderCompare(root, slug, inputs);
      compareSaveBtn.textContent = saved ? "Baseline saved" : "Storage unavailable";
      window.setTimeout(() => {
        compareSaveBtn.textContent = "Save baseline";
      }, 1200);
    });
  }

  if (compareClearBtn instanceof HTMLButtonElement) {
    compareClearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      clearBaseline(slug);
      renderCompare(root, slug, readInputs(form));
    });
  }

  if (sensitivityInput instanceof HTMLSelectElement) {
    sensitivityInput.addEventListener("change", recompute);
  }

  if (sensitivityRange instanceof HTMLSelectElement) {
    sensitivityRange.addEventListener("change", recompute);
  }

}

for (const root of Array.from(document.querySelectorAll("[data-tool]"))) {
  setupToolPage(root);
}
