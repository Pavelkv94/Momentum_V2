import { describe, expect, it } from "vitest";
import { formatDate, formatTime, getGreeting } from "./time";

const at = (h, m = 0, s = 0) => new Date(2024, 10, 11, h, m, s); // Monday, 11 November 2024

describe("formatTime", () => {
  it.each([
    [at(0, 5, 9), "12:05:09 AM"],
    [at(9, 30), "9:30:00 AM"],
    [at(12), "12:00:00 PM"],
    [at(15, 7, 9), "3:07:09 PM"],
    [at(23, 59, 59), "11:59:59 PM"],
  ])("formats %s in 12-hour mode", (date, expected) => {
    expect(formatTime(date)).toBe(expected);
  });

  it("formats in 24-hour mode without a suffix", () => {
    expect(formatTime(at(15, 7, 9), false)).toBe("15:07:09");
    expect(formatTime(at(0, 0, 1), false)).toBe("0:00:01");
  });
});

describe("formatDate", () => {
  it("returns weekday, day and month", () => {
    expect(formatDate(at(10))).toBe("Monday, 11 November");
    expect(formatDate(new Date(2025, 0, 5))).toBe("Sunday, 5 January");
  });
});

describe("getGreeting", () => {
  it.each([
    [0, "Good Night, "],
    [5, "Good Night, "],
    [6, "Good Morning, "],
    [11, "Good Morning, "],
    [12, "Good Afternoon, "],
    [17, "Good Afternoon, "],
    [18, "Good Evening, "],
    [23, "Good Evening, "],
  ])("hour %i -> %s", (hour, expected) => {
    expect(getGreeting(hour)).toBe(expected);
  });
});
