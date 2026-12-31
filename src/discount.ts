/** Discount for heavy parcels. */
export function heavyParcelDiscount(weightKg: number): number {
  return weightKg > 30 ? 0.15 : 0;
}
