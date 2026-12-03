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

const plural = (count: number, singular: string, pluralForm: string): string =>
  `${count} ${count === 1 ? singular : pluralForm}`;

export const formatDuration = ({
  years,
  months,
}: DurationParts): string => {
  if (years > 0 && months > 0) {
    return `${plural(years, "yr", "yrs")} ${plural(months, "mo", "mos")}`;
  }
  if (years > 0) return plural(years, "yr", "yrs");
  return plural(months, "mo", "mos");
};
