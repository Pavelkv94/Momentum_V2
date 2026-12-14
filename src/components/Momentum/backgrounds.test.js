import { describe, expect, it } from "vitest";
import { backgrounds, getPeriodOfDay, pickBackground } from "./backgrounds";

describe("backgrounds", () => {
  it("loads 20 images for every period of the day", () => {
    for (const period of ["morning", "day", "evening", "night"]) {
      expect(backgrounds[period]).toHaveLength(20);
    }
  });
});

describe("getPeriodOfDay", () => {
  it.each([
    [0, "night"],
    [5, "night"],
    [6, "morning"],
    [11, "morning"],
    [12, "day"],
    [17, "day"],
    [18, "evening"],
    [23, "evening"],
  ])("hour %i -> %s", (hour, period) => {
    expect(getPeriodOfDay(hour)).toBe(period);
  });
});

describe("pickBackground", () => {
  const list = ["a.jpg", "b.jpg", "c.jpg"];

  it("never returns the current picture when there is an alternative", () => {
    for (let i = 0; i < 50; i++) {
      expect(pickBackground(10, "b.jpg", list)).not.toBe("b.jpg");
    }
  });

  it("uses the random source to choose among the candidates", () => {
    expect(pickBackground(10, "a.jpg", list, () => 0)).toBe("b.jpg");
    expect(pickBackground(10, "a.jpg", list, () => 0.99)).toBe("c.jpg");
  });

  it("returns the only picture even if it is the current one", () => {
    expect(pickBackground(10, "a.jpg", ["a.jpg"])).toBe("a.jpg");
  });

  it("picks from the period that matches the hour", () => {
    expect(backgrounds.night).toContain(pickBackground(3, ""));
    expect(backgrounds.evening).toContain(pickBackground(20, ""));
  });
});
