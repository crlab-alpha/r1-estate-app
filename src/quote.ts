/** Price of one parcel. Used by other services through the package. */
export function quoteParcel(weightKg: number, zone: string): number {
  const rate = zone === "island" ? 2.4 : 1.1;
  return weightKg * rate;
}
