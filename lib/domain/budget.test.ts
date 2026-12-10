import assert from "node:assert/strict";
import test from "node:test";
import {
  applyPayment,
  commitEstimate,
  confirmAllowanceIncluded,
  projectForecast,
  reconciledPayments,
  reviewBudgetRange,
} from "./budget.ts";
import { nairaToKobo } from "./money.ts";
import {
  sampleAllowances,
  sampleBaseline,
  sampleForecastInput,
  sampleQuoteTotal,
  sampleWithoutApprovedWindow,
} from "./sample-fixture.ts";

const N = (major: bigint) => nairaToKobo(major);

test("sample review range is the quote plus the combined allowance band", () => {
  const range = reviewBudgetRange(sampleQuoteTotal, sampleAllowances);
  assert.equal(range.low, N(40_000_000n));
  assert.equal(range.high, N(41_200_000n));
  assert.equal(range.allowanceLow, N(1_400_000n));
  assert.equal(range.allowanceHigh, N(2_600_000n));
});

test("a confirmed allowance leaves the range and is not replaced with a split", () => {
  const removed = confirmAllowanceIncluded(sampleAllowances, "combined-allowances");
  const range = reviewBudgetRange(sampleQuoteTotal, removed);
  assert.equal(range.low, sampleQuoteTotal);
  assert.equal(range.high, sampleQuoteTotal);
});

test("canonical sample forecast reconciles exactly", () => {
  const forecast = projectForecast(sampleForecastInput);
  assert.equal(forecast.paid, N(18_000_000n));
  assert.equal(forecast.unpaid, N(6_000_000n));
  assert.equal(forecast.uncommitted, N(17_200_000n));
  assert.equal(forecast.projectedFinal, N(41_200_000n));
  assert.equal(forecast.remaining, N(23_200_000n));
  assert.equal(forecast.variance, N(1_200_000n));
  assert.equal(forecast.projectedFinal, sampleBaseline + forecast.variance);
  assert.equal(forecast.unknowns.length, 1);
  assert.equal(forecast.unknowns[0]?.id, "external-drainage");
  assert.equal(forecast.proposed.length, 0);
});

test("the approved window is counted once inside unpaid commitments", () => {
  const forecast = projectForecast(sampleForecastInput);
  const window = sampleForecastInput.commitments.find((item) => item.id === "window");
  assert.ok(window);
  assert.equal(window.amount, N(1_200_000n));
  assert.equal(forecast.variance, window.amount);
  assert.equal(forecast.unpaid > window.amount, true);
});

test("a proposed window does not change the published forecast", () => {
  const published = projectForecast(sampleForecastInput);
  const illustrated = projectForecast(sampleWithoutApprovedWindow());
  assert.equal(illustrated.proposed.length, 1);
  assert.equal(illustrated.projectedFinal, sampleBaseline);
  assert.equal(illustrated.variance, 0n);
  assert.equal(published.projectedFinal - illustrated.projectedFinal, N(1_200_000n));
});

test("a deposit moves value from unpaid to paid without changing the forecast", () => {
  const opened = {
    baseline: N(10_000_000n),
    commitments: [{ id: "works", label: "Works", amount: N(10_000_000n) }],
    payments: [] as { id: string; amount: bigint; commitmentId: string }[],
    uncommitted: [],
    proposed: [],
    unknowns: [],
  };
  const withDeposit = applyPayment(opened, {
    id: "deposit",
    amount: N(2_000_000n),
    commitmentId: "works",
  });
  const afterDeposit = projectForecast(withDeposit);
  assert.equal(afterDeposit.paid, N(2_000_000n));
  assert.equal(afterDeposit.unpaid, N(8_000_000n));
  assert.equal(afterDeposit.projectedFinal, N(10_000_000n));

  const withNext = applyPayment(withDeposit, {
    id: "progress",
    amount: N(3_000_000n),
    commitmentId: "works",
  });
  const afterNext = projectForecast(withNext);
  assert.equal(afterNext.paid, N(5_000_000n));
  assert.equal(afterNext.unpaid, N(5_000_000n));
  assert.equal(afterNext.projectedFinal, N(10_000_000n));
});

test("duplicate payments are rejected", () => {
  const input = {
    ...sampleForecastInput,
    payments: [...sampleForecastInput.payments],
  };
  assert.throws(
    () =>
      applyPayment(input, {
        id: "paid-to-date",
        amount: N(1n),
        commitmentId: "other-commitments",
      }),
    /Duplicate payment/,
  );
  assert.throws(() =>
    projectForecast({
      ...sampleForecastInput,
      payments: [
        ...sampleForecastInput.payments,
        sampleForecastInput.payments[0]!,
      ],
    }),
  );
});

test("an invoice is not a payment", () => {
  const payments = reconciledPayments([
    { kind: "invoice", id: "inv-1", amount: N(5_000_000n) },
    {
      kind: "payment",
      id: "unreconciled",
      amount: N(1_000_000n),
      reconciled: false,
      commitmentId: "works",
    },
    {
      kind: "payment",
      id: "paid",
      amount: N(2_000_000n),
      reconciled: true,
      commitmentId: "works",
    },
  ]);
  assert.deepEqual(payments.map((payment) => payment.id), ["paid"]);
});

test("committing work removes the matching uncommitted estimate", () => {
  const before = projectForecast(sampleForecastInput);
  const next = commitEstimate(sampleForecastInput, "to-commission", {
    id: "newly-contracted",
    label: "Newly contracted work",
    amount: N(17_200_000n),
  });
  const after = projectForecast(next);
  assert.equal(after.uncommitted, 0n);
  assert.equal(after.unpaid, before.unpaid + N(17_200_000n));
  assert.equal(after.projectedFinal, before.projectedFinal);
});

test("overpayment is flagged and not discarded", () => {
  const forecast = projectForecast({
    baseline: N(10_000_000n),
    commitments: [{ id: "works", label: "Works", amount: N(10_000_000n) }],
    payments: [{ id: "over", amount: N(12_000_000n), commitmentId: "works" }],
    uncommitted: [],
    proposed: [],
    unknowns: [{ id: "drainage", label: "External drainage", note: "Still unpriced." }],
  });
  assert.equal(forecast.paid, N(12_000_000n));
  assert.equal(forecast.unpaid, 0n);
  assert.equal(forecast.overpayments[0]?.amount, N(2_000_000n));
  assert.equal(forecast.unknowns[0]?.id, "drainage");
  assert.equal(forecast.projectedFinal, N(12_000_000n));
});
