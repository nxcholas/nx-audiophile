export type Money = {
  amount: string;
  currencyCode: string;
};

export function formatMoney({ amount, currencyCode }: Money) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(amount));
}
