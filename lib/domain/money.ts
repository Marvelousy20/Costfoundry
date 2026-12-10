/** Integer kobo. ₦1 = 100 kobo. Never use binary floating point for money. */
export type Kobo = bigint;

const NAIRA = "\u20A6";
const TENTH_MILLION_KOBO = 10_000_000n;

export function nairaToKobo(majorNaira: bigint): Kobo {
  return majorNaira * 100n;
}

export function formatKobo(amount: Kobo): string {
  const negative = amount < 0n;
  const abs = negative ? -amount : amount;
  const major = abs / 100n;
  const minor = abs % 100n;
  const digits = groupThousands(major.toString());
  const minorPart = minor === 0n ? "" : `.${minor.toString().padStart(2, "0")}`;
  return `${negative ? "\u2212" : ""}${NAIRA}${digits}${minorPart}`;
}

/** Editorial millions, only when the amount lands on a tenth of a million naira. */
export function formatMillions(amount: Kobo): string {
  if (amount % TENTH_MILLION_KOBO !== 0n) {
    throw new Error("Amount is not an exact tenth of a million naira");
  }
  const negative = amount < 0n;
  const tenths = (negative ? -amount : amount) / TENTH_MILLION_KOBO;
  const whole = tenths / 10n;
  const decimal = tenths % 10n;
  return `${negative ? "\u2212" : ""}${NAIRA}${whole.toString()}.${decimal.toString()}m`;
}

export function formatSignedMillions(amount: Kobo): string {
  if (amount > 0n) return `+${formatMillions(amount)}`;
  return formatMillions(amount);
}

function groupThousands(digits: string) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
