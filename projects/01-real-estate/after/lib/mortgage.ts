/**
 * Monthly repayment for a standard repayment (amortising) loan:
 *   M = P × r(1 + r)^n / ((1 + r)^n − 1)
 * where P is the loan, r the monthly interest rate and n the number of months.
 * With a 0% rate the loan is simply divided by the number of months.
 */
export function monthlyRepayment(loan: number, annualRatePercent: number, years: number): number {
  const months = years * 12;
  if (loan <= 0 || months <= 0) return 0;
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return loan / months;
  const growth = (1 + r) ** months;
  return (loan * r * growth) / (growth - 1);
}
