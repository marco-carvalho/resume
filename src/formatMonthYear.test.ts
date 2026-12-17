import { describe, expect, test } from "vitest";

import { formatMonthYear } from "./formatMonthYear";

describe("formatMonthYear", () => {
  test.each([
    { value: "2026-12", expected: "Dec 2026" },
    { value: "2017-01", expected: "Jan 2017" },
    { value: "2019-07", expected: "Jul 2019" },
    { value: "2000-02", expected: "Feb 2000" },
  ])("formats $value as $expected", ({ value, expected }) => {
    expect(formatMonthYear(Temporal.PlainYearMonth.from(value))).toBe(expected);
  });
});
