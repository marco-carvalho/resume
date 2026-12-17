import { describe, expect, test } from "vitest";

import { formatDuration } from "./formatDuration";

describe("formatDuration", () => {
  test.each([
    { years: 1, months: 1, expected: "1 yr 1 mo" },
    { years: 2, months: 3, expected: "2 yrs 3 mos" },
    { years: 1, months: 11, expected: "1 yr 11 mos" },
    { years: 5, months: 1, expected: "5 yrs 1 mo" },
    { years: 1, months: 0, expected: "1 yr" },
    { years: 7, months: 0, expected: "7 yrs" },
    { years: 0, months: 1, expected: "1 mo" },
    { years: 0, months: 6, expected: "6 mos" },
    { years: 0, months: 0, expected: "0 mos" },
  ])("formats $years years and $months months as $expected", ({
    years,
    months,
    expected,
  }) => {
    expect(formatDuration({ years, months })).toBe(expected);
  });
});
