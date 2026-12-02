"use client";

import { useId, useState } from "react";
import { convert, filterCurrency, formatMoney, RATES_AS_OF } from "@/lib/money";
import { monthlyRepayment } from "@/lib/mortgage";
import { usePreferences } from "@/lib/preferences";
import type { CurrencyCode } from "@/lib/types";

type Props = { price: number; currency: CurrencyCode };

/**
 * Illustrative repayment calculator for homes for sale. Uses the standard
 * repayment-mortgage formula; real loan terms for foreign buyers vary by lender.
 */
export function CostEstimator({ price, currency }: Props) {
  const uid = useId();
  const { currency: display } = usePreferences();
  const shown: CurrencyCode = display === "LOCAL" ? currency : filterCurrency(display);
  const [deposit, setDeposit] = useState(30);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(25);

  const priceShown = convert(price, currency, shown);
  const loan = priceShown * (1 - deposit / 100);
  const monthly = monthlyRepayment(loan, rate, years);
  const money = (value: number) => formatMoney(value, shown);

  return (
    <section aria-labelledby={`${uid}-heading`} className="rounded-card bg-sand p-6 sm:p-8">
      <h2 id={`${uid}-heading`} className="text-2xl">
        Estimate your repayments
      </h2>
      <p className="mt-2 text-sm text-slate">Adjust the numbers to see an illustrative monthly repayment.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <label htmlFor={`${uid}-deposit`} className="flex justify-between text-sm font-semibold">
            Deposit <output htmlFor={`${uid}-deposit`}>{deposit}%</output>
          </label>
          <input
            id={`${uid}-deposit`}
            type="range"
            min={10}
            max={90}
            step={5}
            value={deposit}
            onChange={(e) => setDeposit(Number(e.target.value))}
            className="mt-3 w-full accent-terracotta"
            aria-valuetext={`${deposit} percent, ${money(priceShown * (deposit / 100))}`}
          />
          <p className="mt-1 text-sm text-slate">{money(priceShown * (deposit / 100))}</p>
        </div>
        <div>
          <label htmlFor={`${uid}-rate`} className="block text-sm font-semibold">
            Interest rate (% per year)
          </label>
          <input
            id={`${uid}-rate`}
            type="number"
            inputMode="decimal"
            min={0}
            max={20}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Math.min(20, Math.max(0, Number(e.target.value) || 0)))}
            className="mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-years`} className="block text-sm font-semibold">
            Loan term
          </label>
          <select
            id={`${uid}-years`}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5"
          >
            {[10, 15, 20, 25, 30].map((y) => (
              <option key={y} value={y}>
                {y} years
              </option>
            ))}
          </select>
        </div>
      </div>

      <dl className="mt-8 grid gap-4 border-t border-sand-deep pt-6 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-slate">Loan amount</dt>
          <dd className="mt-1 text-lg font-semibold">{money(loan)}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate">Monthly repayment</dt>
          <dd className="mt-1 font-display text-3xl font-semibold text-terracotta" aria-live="polite" data-testid="monthly-repayment">
            {money(monthly)}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-slate">Total interest</dt>
          <dd className="mt-1 text-lg font-semibold">{money(Math.max(0, monthly * years * 12 - loan))}</dd>
        </div>
      </dl>
      <p className="mt-6 text-xs leading-relaxed text-slate">
        Illustration only, not financial advice. Lenders set their own deposit, rate and term limits for foreign buyers, and buying
        costs such as taxes and legal fees are not included.
        {shown !== currency && ` Converted from ${currency} at indicative demo rates (${RATES_AS_OF}).`}
      </p>
    </section>
  );
}
