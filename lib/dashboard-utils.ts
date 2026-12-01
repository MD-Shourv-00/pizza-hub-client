// Merge these helpers into your existing lib/utils.ts if it already exports cn().
export function formatCurrency(amount: number, currency = "BDT") {

  return new Intl.NumberFormat("en-BD", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount || 0);

}

export function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-BD", { day: "2-digit", month: "short", year: "numeric" });
}

export function initials(name = "User") {
  return name.split(" ").filter(Boolean).slice(0, 2).map(x => x[0]).join("").toUpperCase();
}


export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
