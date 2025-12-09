export function formatCurrency(amount: number) {
    return new Intl.NumberFormat("ARS", {
        style: "currency",
        currency: "ARS",
        minimumFractionDigits: 2
    }).format(amount)
}