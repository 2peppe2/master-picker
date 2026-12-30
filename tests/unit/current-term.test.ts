import { describe, expect, it } from "vitest";
import {
  getCurrentAcademicTerm,
  getCurrentTermSemester,
} from "@/features/dashboard/components/Schedule/currentTerm";

describe("current dashboard term", () => {
  it.each([
    ["2026-06-07T21:59:59Z", 2026, "VT"],
    ["2026-06-07T22:00:00Z", 2026, "HT"],
    ["2026-07-15T12:00:00Z", 2026, "HT"],
    ["2026-12-22T22:59:59Z", 2026, "HT"],
    ["2026-12-22T23:00:00Z", 2027, "VT"],
    ["2027-01-01T12:00:00Z", 2027, "VT"],
    ["2027-05-26T21:59:59Z", 2027, "VT"],
    ["2027-05-26T22:00:00Z", 2027, "HT"],
  ])("selects the focus term at %s", (timestamp, year, semester) => {
    expect(getCurrentAcademicTerm(new Date(timestamp))).toEqual({
      year,
      semester,
    });
  });

  it("maps the selected start year to the current visible master term", () => {
    expect(
      getCurrentTermSemester({
        startingYear: 2023,
        visibleSemesters: [6, 7, 8, 9],
        today: new Date("2026-12-30T12:00:00Z"),
      }),
    ).toBe(7);
  });

  it("clamps a future programme to its first visible master term", () => {
    expect(
      getCurrentTermSemester({
        startingYear: 2028,
        visibleSemesters: [6, 7, 8, 9],
        today: new Date(2026, 7, 8),
      }),
    ).toBe(6);
  });
});
