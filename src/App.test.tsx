import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import type { RenderResult } from "vitest-browser-react";

import App from "./App";
import cv from "./CV";
import { formatDuration } from "./formatDuration";
import { formatMonthYear } from "./formatMonthYear";
import { inclusiveMonthSpan } from "./inclusiveMonthSpan";
import type { Experience, StackItem } from "./types";

interface SpanSnapshot {
  className: string;
  textContent: string | null;
}

const now = Temporal.PlainDateTime.from("2027-05-15T12:00").toZonedDateTime(
  Temporal.Now.timeZoneId(),
);

const renderApp = (): Promise<RenderResult> => render(<App />);

const stackLabel = (item: StackItem): string =>
  typeof item === "string"
    ? item
    : `${item.name} (${item.substacks.join(", ")})`;

const periodLabel = ({ from, to }: Experience): string => {
  const end = to ? formatMonthYear(to) : "Present";
  const duration = formatDuration(
    inclusiveMonthSpan(from, to ?? now.toPlainDate().toPlainYearMonth()),
  );
  return `${formatMonthYear(from)} - ${end} · ${duration}`;
};

const nowrapSpans = (bullet: string): SpanSnapshot[] =>
  bullet
    .split(" ")
    .filter((word) => word.includes("-"))
    .map((textContent) => ({ className: "whitespace-nowrap", textContent }));

const renderedSpans = (item: Element): SpanSnapshot[] =>
  Array.from(item.querySelectorAll("span"), ({ className, textContent }) => ({
    className,
    textContent,
  }));

describe("App", () => {
  beforeEach(() => {
    vi.setSystemTime(now);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("renders the name and the location as plain text", async () => {
    const screen = await renderApp();

    await expect.element(screen.getByText(cv.name)).toBeVisible();
    await expect.element(screen.getByText(cv.location)).toBeVisible();
    expect(screen.getByRole("link", { name: cv.location }).query()).toBeNull();
  });

  test.each([
    { label: cv.mail, href: `mailto:${cv.mail}` },
    {
      label: `github.com/${cv.github}`,
      href: `https://github.com/${cv.github}`,
    },
    {
      label: `linkedin.com/in/${cv.linkedin}`,
      href: `https://linkedin.com/in/${cv.linkedin}`,
    },
  ])("links $label to $href", async ({ label, href }) => {
    const screen = await renderApp();

    await expect
      .element(screen.getByRole("link", { name: label }))
      .toHaveAttribute("href", href);
  });

  test.each(["Work Experience", "Education", "Languages"])(
    "renders the %s section",
    async (title) => {
      const screen = await renderApp();

      await expect.element(screen.getByText(title)).toBeVisible();
    },
  );

  test.each(cv.experiences)(
    "renders the $company experience",
    async (experience) => {
      const screen = await renderApp();

      await expect.element(screen.getByText(experience.company)).toBeVisible();
      await expect.element(screen.getByText(periodLabel(experience))).toBeVisible();
      await expect
        .element(screen.getByText(experience.stack.map(stackLabel).join(", ")))
        .toBeVisible();

      const items = screen
        .getByRole("list")
        .filter({ hasText: experience.bullets[0] })
        .getByRole("listitem")
        .elements();

      expect(items.map((item) => item.textContent)).toEqual(experience.bullets);
      expect(items.map(renderedSpans)).toEqual(
        experience.bullets.map(nowrapSpans),
      );
    },
  );

  test("renders each position once per experience holding it", async () => {
    const screen = await renderApp();
    const positions = cv.experiences.map(({ position }) => position);

    for (const position of new Set(positions)) {
      expect(screen.getByText(position).elements()).toHaveLength(
        positions.filter((held) => held === position).length,
      );
    }
  });

  test.each(cv.educations)(
    "renders the $course education",
    async ({ university, degree, course, from, to }) => {
      const screen = await renderApp();

      await expect.element(screen.getByText(university)).toBeVisible();
      await expect
        .element(screen.getByText(`${degree} - ${course}`))
        .toBeVisible();
      await expect
        .element(
          screen.getByText(`${formatMonthYear(from)} - ${formatMonthYear(to)}`),
        )
        .toBeVisible();
    },
  );

  test.each(cv.languages)(
    "renders $name at $level level",
    async ({ name, level }) => {
      const screen = await renderApp();

      await expect.element(screen.getByText(`${name}:`)).toBeVisible();
      await expect.element(screen.getByText(level)).toBeVisible();
    },
  );
});
