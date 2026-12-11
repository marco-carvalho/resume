export interface DurationParts {
  years: number;
  months: number;
}

export const inclusiveMonthSpan = (
  from: Temporal.PlainYearMonth,
  to: Temporal.PlainYearMonth,
): DurationParts => {
  const total = (to.year - from.year) * 12 + (to.month - from.month) + 1;
  return { years: Math.floor(total / 12), months: total % 12 };
};
