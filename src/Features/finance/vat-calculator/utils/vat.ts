export interface VatResult {
  subtotal: number;
  vat: number;
  total: number;
}

const VAT_RATE = 0.12;

export function calculateFromSubtotal(amount: number): VatResult {
  const vat = amount * VAT_RATE;
  const total = amount + vat;

  return {
    subtotal: amount,
    vat,
    total,
  };
}

export function calculateFromTotal(amount: number): VatResult {
  const subtotal = amount / (1 + VAT_RATE);
  const vat = amount - subtotal;

  return {
    subtotal,
    vat,
    total: amount,
  };
}