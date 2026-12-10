import {
  type Allowance,
  type ForecastInput,
} from "./budget";
import { nairaToKobo, type Kobo } from "./money";

const N = (majorNaira: bigint): Kobo => nairaToKobo(majorNaira);

export const sampleQuoteTotal = N(38_600_000n);
export const sampleAllowanceLow = N(1_400_000n);
export const sampleAllowanceHigh = N(2_600_000n);
export const sampleBaseline = N(40_000_000n);

/**
 * The ₦6.0m unpaid bucket contains the ₦1.2m window.
 * The remainder stays inside that bucket and is not published as its own line.
 */
const otherCommitments = N(22_800_000n);
const windowUpgrade = N(1_200_000n);
const paidToDate = N(18_000_000n);
const stillToCommission = N(17_200_000n);

export const sampleAllowances: Allowance[] = [
  {
    id: "combined-allowances",
    label: "Two incremental allowances, combined",
    low: sampleAllowanceLow,
    high: sampleAllowanceHigh,
    confirmedIncluded: false,
  },
];

export const sampleForecastInput: ForecastInput = {
  baseline: sampleBaseline,
  commitments: [
    {
      id: "other-commitments",
      label: "Approved commitments other than the window upgrade",
      amount: otherCommitments,
    },
    {
      id: "window",
      label: "Approved window upgrade",
      amount: windowUpgrade,
    },
  ],
  payments: [
    {
      id: "paid-to-date",
      amount: paidToDate,
      commitmentId: "other-commitments",
    },
  ],
  uncommitted: [
    {
      id: "to-commission",
      label: "Work still to commission",
      amount: stillToCommission,
    },
  ],
  proposed: [],
  unknowns: [
    {
      id: "external-drainage",
      label: "External drainage",
      note: "Drawing C-03 shows the work and the quote has no separate price. It is not valued at zero, and it is not inside the uncommitted estimate.",
    },
  ],
};

export function sampleWithoutApprovedWindow(input: ForecastInput = sampleForecastInput): ForecastInput {
  const window = input.commitments.find((commitment) => commitment.id === "window");
  if (!window) return input;
  return {
    ...input,
    commitments: input.commitments.filter((commitment) => commitment.id !== "window"),
    proposed: [
      ...input.proposed,
      { id: window.id, label: window.label, amount: window.amount },
    ],
  };
}
