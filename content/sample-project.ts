import { projectForecast, reviewBudgetRange } from "@/lib/domain/budget";
import { formatKobo, formatMillions, formatSignedMillions } from "@/lib/domain/money";
import {
  sampleAllowances,
  sampleBaseline,
  sampleForecastInput,
  sampleQuoteTotal,
  sampleWithoutApprovedWindow,
} from "@/lib/domain/sample-fixture";

export type FindingStatus = "included" | "clarification" | "unpriced" | "outside";

export type SampleFinding = {
  id: string;
  title: string;
  stage: string;
  status: FindingStatus;
  source: string;
  evidence: string;
  question: string | null;
};

const range = reviewBudgetRange(sampleQuoteTotal, sampleAllowances);
const forecast = projectForecast(sampleForecastInput);
const illustrated = projectForecast(sampleWithoutApprovedWindow());

function share(part: bigint, whole: bigint) {
  if (whole <= 0n) return 0;
  return Number((part * 10_000n) / whole) / 100;
}

export const sampleProject = {
  label: "Fictional sample",
  place: "Ibadan",
  typology: "Four-bedroom home",
  disclaimer: "Not a client project. Not a price for any real building.",
  version: "Sample document v1",
  quoteDate: "Not stated in the fictional excerpt.",
  drawings: "Drawing C-03 is the only drawing reference in the excerpt.",
  quoteTotal: sampleQuoteTotal,
  quoteTotalFull: formatKobo(sampleQuoteTotal),
  quoteTotalShort: formatMillions(sampleQuoteTotal),
  allowanceLabel: "Two incremental allowances, combined",
  allowanceNote: "Individual splits are not stated. They are not shown as separate lines.",
  allowanceLow: formatMillions(range.allowanceLow),
  allowanceHigh: formatMillions(range.allowanceHigh),
  allowanceFull: `${formatKobo(range.allowanceLow)}\u2013${formatKobo(range.allowanceHigh)}`,
  reviewedLow: formatMillions(range.low),
  reviewedHigh: formatMillions(range.high),
  reviewedFull: `${formatKobo(range.low)}\u2013${formatKobo(range.high)}`,
  quoteShare: share(sampleQuoteTotal, range.high),
  allowanceShare: share(range.allowanceHigh, range.high),
  decision:
    "The quoted total is ₦38.6 million. The working budget for the reviewed scope is ₦40.0–₦41.2 million after one combined allowance range of ₦1.4–₦2.6 million. External drainage is still unpriced, so it sits outside that range.",
  priceBasis:
    "The working range adds the quoted total to the combined allowance range. It is not a new measured estimate, and the excerpt gives no separate market-rate date.",
  assumptions: [
    "The fictional quoted total is ₦38,600,000.",
    "Two incremental allowances together span ₦1,400,000 to ₦2,600,000. Their separate amounts are not stated.",
    "Unpriced work, including external drainage, is not entered as zero and is not inside the allowance range.",
    "If an allowance is later confirmed as already priced, it comes out of the range.",
    "The figures describe only the reviewed scope of this sample.",
  ],
  exclusions:
    "Example only: statutory approvals and external utility connections are outside the scope of this fictional review. This is not a universal exclusion list.",
  signOff:
    "Reviewer sign-off: none. A named quantity surveyor is not shown, because this sample must not impersonate a reviewer.",
} as const;

export const sampleFindings: SampleFinding[] = [
  {
    id: "roof-structure",
    title: "Roof structure",
    stage: "Structure",
    status: "included",
    source: "Fictional sample quote. No line number is given in the excerpt, so none is shown.",
    evidence:
      "The sample treats the roof structure as included in the quoted total. No incremental allowance is added for it.",
    question: null,
  },
  {
    id: "electrical-fittings",
    title: "Electrical fittings",
    stage: "Services",
    status: "clarification",
    source: "Quote item 9.2",
    evidence:
      "Wiring is listed under quote item 9.2. The excerpt does not state the fittings, the quantities, or whether installation is included.",
    question:
      "Specify the fittings, quantities, and installation included under quote item 9.2.",
  },
  {
    id: "external-drainage",
    title: "External drainage",
    stage: "External works",
    status: "unpriced",
    source: "Drawing C-03",
    evidence:
      "Drawing C-03 shows external drainage, and no separate price is shown in the quote. No separate price does not prove the work is excluded.",
    question:
      "Where is external drainage covered in the quote, or please provide a separate line.",
  },
];

export const sampleBudget = {
  label: "Fictional sample update",
  baseline: formatMillions(sampleBaseline),
  baselineFull: formatKobo(sampleBaseline),
  paid: formatMillions(forecast.paid),
  paidFull: formatKobo(forecast.paid),
  unpaid: formatMillions(forecast.unpaid),
  unpaidFull: formatKobo(forecast.unpaid),
  uncommitted: formatMillions(forecast.uncommitted),
  uncommittedFull: formatKobo(forecast.uncommitted),
  projected: formatMillions(forecast.projectedFinal),
  projectedFull: formatKobo(forecast.projectedFinal),
  remaining: formatMillions(forecast.remaining),
  remainingFull: formatKobo(forecast.remaining),
  variance: formatSignedMillions(forecast.variance),
  varianceFull: `+${formatKobo(forecast.variance)}`,
  asOf: "No calendar date is given for this fictional update.",
  window: "₦1.2m approved window upgrade",
  windowNote:
    "The approved window upgrade of ₦1.2 million sits inside the ₦6.0 million unpaid commitments. It is not added again on top of the projected final cost.",
  unknown: forecast.unknowns[0]!,
  shares: {
    paid: share(forecast.paid, forecast.projectedFinal),
    unpaid: share(forecast.unpaid, forecast.projectedFinal),
    uncommitted: share(forecast.uncommitted, forecast.projectedFinal),
  },
  illustrated: {
    projected: formatMillions(illustrated.projectedFinal),
    projectedFull: formatKobo(illustrated.projectedFinal),
    paid: formatMillions(illustrated.paid),
    paidFull: formatKobo(illustrated.paid),
    unpaid: formatMillions(illustrated.unpaid),
    unpaidFull: formatKobo(illustrated.unpaid),
    uncommitted: formatMillions(illustrated.uncommitted),
    uncommittedFull: formatKobo(illustrated.uncommitted),
    remaining: formatMillions(illustrated.remaining),
    remainingFull: formatKobo(illustrated.remaining),
    variance: formatSignedMillions(illustrated.variance),
    varianceFull: formatKobo(illustrated.variance),
    shares: {
      paid: share(illustrated.paid, illustrated.projectedFinal),
      unpaid: share(illustrated.unpaid, illustrated.projectedFinal),
      uncommitted: share(illustrated.uncommitted, illustrated.projectedFinal),
    },
  },
} as const;

export const heroQuestion = sampleFindings[1]!;
