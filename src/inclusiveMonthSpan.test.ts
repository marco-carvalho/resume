import { describe, expect, test } from "vitest";

import { inclusiveMonthSpan } from "./inclusiveMonthSpan";

describe("inclusiveMonthSpan", () => {
  test.each([
    { from: "2019-01", to: "2019-01", years: 0, months: 1 },
    { from: "2019-01", to: "2019-06", years: 0, months: 6 },
    { from: "2018-12", to: "2019-01", years: 0, months: 2 },
    { from: "2017-07", to: "2018-06", years: 1, months: 0 },
    { from: "2015-01", to: "2016-12", years: 2, months: 0 },
    { from: "2019-07", to: "2024-12", years: 5, months: 6 },
    { from: "2012-07", to: "2018-12", years: 6, months: 6 },
    { from: "2025-01", to: "2026-12", years: 2, months: 0 },
  ])("counts $from through $to as $years years and $months months", ({
    from,
    to,
    years,
    months,
  }) => {
    expect(
      inclusiveMonthSpan(
        Temporal.PlainYearMonth.from(from),
        Temporal.PlainYearMonth.from(to),
      ),
    ).toEqual({ years, months });
  });
});
