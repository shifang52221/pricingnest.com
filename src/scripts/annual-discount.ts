import { compute } from "./calculators";

export function setupAnnualCalculator(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>("form")!;
  const monthly = form.elements.namedItem("monthlyPrice") as HTMLInputElement;
  const discount = form.elements.namedItem("annualDiscountPct") as HTMLInputElement;
  const currency = form.elements.namedItem("currency") as HTMLSelectElement;
  const error = root.querySelector<HTMLElement>("[data-annual-error]")!;
  const share = root.querySelector<HTMLInputElement>("[data-share-link]")!;
  const status = root.querySelector<HTMLElement>("[data-action-status]")!;
  const table = root.querySelector<HTMLTableSectionElement>("[data-annual-comparison]")!;
  const download = root.querySelector<HTMLButtonElement>("[data-download-csv]")!;
  const copy = root.querySelector<HTMLButtonElement>("[data-copy-link]")!;
  const allowedCurrencies = Array.from(currency.options, option => option.value);
  const params = new URLSearchParams(location.search);
  if (params.has("monthlyPrice")) monthly.value = params.get("monthlyPrice")!;
  if (params.has("annualDiscountPct")) discount.value = params.get("annualDiscountPct")!;
  if (allowedCurrencies.includes(params.get("currency") ?? "")) currency.value = params.get("currency")!;
  const inputs = () => ({ monthlyPrice: monthly.value, annualDiscountPct: discount.value, currency: currency.value });
  const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: currency.value, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  const valid = () => monthly.validity.valid && discount.validity.valid && Number.isFinite(Number(monthly.value)) && Number.isFinite(Number(discount.value)) && Number.isFinite(Number(monthly.value) * 12);
  const link = () => {
    const url = new URL(location.pathname, location.origin);
    url.search = new URLSearchParams(inputs()).toString();
    return url.toString();
  };
  const update = () => {
    const isValid = valid();
    error.hidden = isValid;
    error.textContent = isValid ? "" : "Enter a non-negative monthly price and a discount from 0 to 100%. Values must produce a finite annual total.";
    monthly.setAttribute("aria-invalid", String(!monthly.validity.valid || !Number.isFinite(Number(monthly.value) * 12)));
    discount.setAttribute("aria-invalid", String(!discount.validity.valid));
    download.disabled = copy.disabled = !isValid;
    share.value = isValid ? link() : "";
    const result = isValid ? compute("annual-discount-calculator", inputs()) : {};
    root.querySelectorAll<HTMLElement>("[data-output]").forEach(row => {
      row.querySelector<HTMLElement>("[data-output-value]")!.textContent = isValid ? money(Number(result[row.dataset.output!])) : "—";
    });
    root.querySelector<HTMLElement>("[data-monthly-total]")!.textContent = isValid ? money(Number(monthly.value) * 12) : "—";
    root.querySelector<HTMLElement>("[data-annual-summary]")!.textContent = isValid ? `Save ${Number(discount.value)}% compared with 12 monthly payments. Check your plan’s renewal and cancellation terms.` : "Correct the inputs to compare prices.";
    table.replaceChildren();
    if (isValid) for (const value of [10, 15, 20]) {
      const scenario = compute("annual-discount-calculator", { ...inputs(), annualDiscountPct: String(value) });
      const row = document.createElement("tr");
      const header = document.createElement("th"); header.scope = "row";
      const button = document.createElement("button"); button.type = "button"; button.dataset.applyDiscount = String(value); button.textContent = `${value}%`; button.setAttribute("aria-label", `Use ${value}% annual discount`);
      header.append(button); row.append(header);
      for (const key of ["annualPrice", "effectiveMonthly", "annualSavings"]) { const cell = document.createElement("td"); cell.textContent = money(Number(scenario[key])); row.append(cell); }
      table.append(row);
    }
  };
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", () => { status.textContent = ""; update(); });
  form.addEventListener("change", update);
  form.addEventListener("reset", event => {
    event.preventDefault();
    monthly.value = "49";
    discount.value = "15";
    currency.value = "USD";
    status.textContent = "Example restored.";
    update();
  });
  table.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("[data-apply-discount]") : null;
    if (!target) return;
    discount.value = target.dataset.applyDiscount!; update(); status.textContent = `${discount.value}% discount applied.`;
  });
  copy.addEventListener("click", async () => {
    if (!valid()) return;
    try { await navigator.clipboard.writeText(link()); status.textContent = "Share link copied."; }
    catch { share.focus(); share.select(); status.textContent = "Select and copy the scenario link above."; }
  });
  download.addEventListener("click", () => {
    if (!valid()) return;
    const result = compute("annual-discount-calculator", inputs());
    const csv = [["Metric", "Value", "Currency"], ["Monthly price", monthly.value, currency.value], ["Annual discount (%)", discount.value, ""], ["Monthly billing annual total", String(Number(monthly.value) * 12), currency.value], ...Object.entries(result).map(([key, value]) => [key, String(value), currency.value])].map(row => row.join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "annual-discount-calculator.csv"; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000); status.textContent = "CSV downloaded.";
  });
  update();
}