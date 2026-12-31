/** Discount for heavy parcels. */
export function heavyParcelDiscount(weightKg: number): number {
  return weightKg > 30 ? 0.15 : 0;
}

/** Discount for parcels sent in bulk. */
export function bulkParcelDiscount(count: number): number {
  return count > 100 ? 0.2 : 0;
}
