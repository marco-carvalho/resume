import type { DurationParts } from "./inclusiveMonthSpan";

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
