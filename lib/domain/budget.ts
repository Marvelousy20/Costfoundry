import type { Kobo } from "./money";

export type Allowance = {
  id: string;
  label: string;
  low: Kobo;
  high: Kobo;
  confirmedIncluded: boolean;
};

export type ApprovedCommitment = {
  id: string;
  label: string;
  amount: Kobo;
};

export type ReconciledPayment = {
  id: string;
  amount: Kobo;
  commitmentId: string;
};

export type UncommittedEstimate = {
  id: string;
  label: string;
  amount: Kobo;
};

export type ProposedChange = {
  id: string;
  label: string;
  amount: Kobo;
};

export type UnknownItem = {
  id: string;
  label: string;
  note: string;
};

export type CostRecord =
  | { kind: "invoice"; id: string; amount: Kobo }
  | {
      kind: "payment";
      id: string;
      amount: Kobo;
      reconciled: boolean;
      commitmentId: string;
    };

export type ForecastInput = {
  baseline: Kobo;
  commitments: ApprovedCommitment[];
  payments: ReconciledPayment[];
  uncommitted: UncommittedEstimate[];
  proposed: ProposedChange[];
  unknowns: UnknownItem[];
};

export type Overpayment = {
  commitmentId: string;
  amount: Kobo;
};

export type Forecast = {
  paid: Kobo;
  unpaid: Kobo;
  uncommitted: Kobo;
  projectedFinal: Kobo;
  remaining: Kobo;
  variance: Kobo;
  overpayments: Overpayment[];
  proposed: ProposedChange[];
  unknowns: UnknownItem[];
};

export function reviewBudgetRange(quoteTotal: Kobo, allowances: Allowance[]) {
  let allowanceLow = 0n;
  let allowanceHigh = 0n;
  for (const allowance of allowances) {
    if (allowance.low < 0n || allowance.high < allowance.low) {
      throw new Error("Allowance range is invalid");
    }
    if (allowance.confirmedIncluded) continue;
    allowanceLow += allowance.low;
    allowanceHigh += allowance.high;
  }
  return {
    allowanceLow,
    allowanceHigh,
    low: quoteTotal + allowanceLow,
    high: quoteTotal + allowanceHigh,
  };
}

export function confirmAllowanceIncluded(allowances: Allowance[], id: string) {
  if (!allowances.some((allowance) => allowance.id === id)) {
    throw new Error("Unknown allowance");
  }
  return allowances.map((allowance) =>
    allowance.id === id ? { ...allowance, confirmedIncluded: true } : allowance,
  );
}

export function reconciledPayments(records: CostRecord[]): ReconciledPayment[] {
  return records.flatMap((record) => {
    if (record.kind !== "payment" || !record.reconciled) return [];
    return [
      {
        id: record.id,
        amount: record.amount,
        commitmentId: record.commitmentId,
      },
    ];
  });
}

export function projectForecast(input: ForecastInput): Forecast {
  assertUnique(
    input.payments.map((payment) => payment.id),
    "Duplicate payment",
  );
  assertUnique(
    input.commitments.map((commitment) => commitment.id),
    "Duplicate commitment",
  );
  if (input.baseline < 0n) throw new Error("Baseline cannot be negative");

  const commitments = new Map(
    input.commitments.map((commitment) => [commitment.id, commitment]),
  );
  const paidByCommitment = new Map<string, Kobo>();

  for (const payment of input.payments) {
    if (payment.amount <= 0n) throw new Error("Payment must be positive");
    if (!commitments.has(payment.commitmentId)) {
      throw new Error("Payment is not linked to a commitment");
    }
    paidByCommitment.set(
      payment.commitmentId,
      (paidByCommitment.get(payment.commitmentId) ?? 0n) + payment.amount,
    );
  }

  let unpaid = 0n;
  const overpayments: Overpayment[] = [];
  for (const commitment of input.commitments) {
    if (commitment.amount < 0n) throw new Error("Commitment cannot be negative");
    const linked = paidByCommitment.get(commitment.id) ?? 0n;
    if (linked > commitment.amount) {
      overpayments.push({
        commitmentId: commitment.id,
        amount: linked - commitment.amount,
      });
    } else {
      unpaid += commitment.amount - linked;
    }
  }

  const paid = input.payments.reduce((sum, payment) => sum + payment.amount, 0n);
  const uncommitted = input.uncommitted.reduce((sum, estimate) => {
    if (estimate.amount < 0n) throw new Error("Uncommitted estimate cannot be negative");
    return sum + estimate.amount;
  }, 0n);

  for (const change of input.proposed) {
    if (change.amount < 0n) throw new Error("Proposed change cannot be negative");
  }

  const projectedFinal = paid + unpaid + uncommitted;
  return {
    paid,
    unpaid,
    uncommitted,
    projectedFinal,
    remaining: unpaid + uncommitted,
    variance: projectedFinal - input.baseline,
    overpayments,
    proposed: input.proposed,
    unknowns: input.unknowns,
  };
}

export function applyPayment(
  input: ForecastInput,
  payment: ReconciledPayment,
): ForecastInput {
  if (input.payments.some((existing) => existing.id === payment.id)) {
    throw new Error("Duplicate payment");
  }
  return { ...input, payments: [...input.payments, payment] };
}

export function commitEstimate(
  input: ForecastInput,
  uncommittedId: string,
  commitment: ApprovedCommitment,
): ForecastInput {
  if (!input.uncommitted.some((estimate) => estimate.id === uncommittedId)) {
    throw new Error("Unknown uncommitted estimate");
  }
  if (input.commitments.some((existing) => existing.id === commitment.id)) {
    throw new Error("Duplicate commitment");
  }
  return {
    ...input,
    uncommitted: input.uncommitted.filter((estimate) => estimate.id !== uncommittedId),
    commitments: [...input.commitments, commitment],
  };
}

function assertUnique(ids: string[], message: string) {
  if (new Set(ids).size !== ids.length) throw new Error(message);
}
