import { describe, expect, it } from "vitest";

import { Validator } from "../src";
import {
  ArrayLengthRule,
  BooleanRule,
  DateRule,
  FiniteNumberRule,
  IntegerRule,
  MaxLengthRule,
  MaxValueRule,
  OneOfRule,
  PatternRule,
  UniqueItemsRule,
  UrlRule,
} from "../src/rules";

describe("Additional validation rules", () => {
  describe("ArrayLengthRule", () => {
    const rule = new ArrayLengthRule(1, 2);

    it("accepts arrays at either inclusive limit", () => {
      expect(rule.validate(["a"])).toBe(true);
      expect(rule.validate(["a", "b"])).toBe(true);
    });

    it("rejects arrays outside the limits and values that are not arrays", () => {
      expect(rule.validate([])).toBe(false);
      expect(rule.validate(["a", "b", "c"])).toBe(false);
      expect(rule.validate({ length: 1 })).toBe(false);
    });

    it("supports an empty array by default and a minimum without a maximum", () => {
      expect(new ArrayLengthRule().validate([])).toBe(true);
      expect(new ArrayLengthRule(2).validate([1, 2, 3])).toBe(true);
    });

    it("rejects invalid or inverted bounds", () => {
      expect(() => new ArrayLengthRule(-1)).toThrow();
      expect(() => new ArrayLengthRule(1.5)).toThrow();
      expect(() => new ArrayLengthRule(Infinity)).toThrow();
      expect(() => new ArrayLengthRule(0, -1)).toThrow();
      expect(() => new ArrayLengthRule(0, 1.5)).toThrow();
      expect(() => new ArrayLengthRule(2, 1)).toThrow();
    });
  });

  describe("DateRule", () => {
    const rule = new DateRule();

    it.each(["2025-04-30", "2024-02-29", "2000-02-29", "0001-01-01"])(
      "accepts the calendar date %s",
      (value) => expect(rule.validate(value)).toBe(true),
    );

    it.each([
      "2023-02-29",
      "1900-02-29",
      "2025-04-31",
      "2025-00-01",
      "2025-13-01",
      "2025-01-00",
      "0000-01-01",
      "2025-1-01",
      "2025-01-1",
      "2025-01-01T00:00:00Z",
      new Date("2025-01-01"),
    ])("rejects the value %s", (value) => {
      expect(rule.validate(value)).toBe(false);
    });
  });

  describe("IntegerRule", () => {
    const rule = new IntegerRule();

    it("accepts integer numbers", () => {
      expect(rule.validate(10)).toBe(true);
      expect(rule.validate(0)).toBe(true);
      expect(rule.validate(-5)).toBe(true);
    });

    it("rejects non-integer values", () => {
      expect(rule.validate(10.5)).toBe(false);
      expect(rule.validate(NaN)).toBe(false);
      expect(rule.validate(Infinity)).toBe(false);
      expect(rule.validate("10")).toBe(false);
      expect(rule.validate(null)).toBe(false);
    });
  });

  describe("FiniteNumberRule", () => {
    const rule = new FiniteNumberRule();

    it("accepts finite numbers", () => {
      expect(rule.validate(10)).toBe(true);
      expect(rule.validate(0.5)).toBe(true);
      expect(rule.validate(-100)).toBe(true);
    });

    it("rejects non-finite values", () => {
      expect(rule.validate(Infinity)).toBe(false);
      expect(rule.validate(-Infinity)).toBe(false);
      expect(rule.validate(NaN)).toBe(false);
      expect(rule.validate("10")).toBe(false);
    });
  });

  describe("BooleanRule", () => {
    const rule = new BooleanRule();

    it("accepts boolean values", () => {
      expect(rule.validate(true)).toBe(true);
      expect(rule.validate(false)).toBe(true);
    });

    it("rejects non-boolean values", () => {
      expect(rule.validate(1)).toBe(false);
      expect(rule.validate("true")).toBe(false);
      expect(rule.validate(null)).toBe(false);
    });
  });

  describe("MaxLengthRule", () => {
    const rule = new MaxLengthRule(3);

    it("accepts strings up to the inclusive limit", () => {
      expect(rule.validate("ab")).toBe(true);
      expect(rule.validate("abc")).toBe(true);
      expect(new MaxLengthRule(0).validate("")).toBe(true);
    });

    it("rejects longer strings and values that are not strings", () => {
      expect(rule.validate("abcd")).toBe(false);
      expect(rule.validate(["a"])).toBe(false);
    });

    it.each([-1, 1.5, NaN, Infinity])("rejects a limit of %s", (limit) => {
      expect(() => new MaxLengthRule(limit)).toThrow();
    });
  });

  describe("MaxValueRule", () => {
    const rule = new MaxValueRule(2.5);

    it("accepts finite numbers up to the inclusive limit", () => {
      expect(rule.validate(-3)).toBe(true);
      expect(rule.validate(2.5)).toBe(true);
    });

    it.each([2.6, "2", NaN, Infinity, -Infinity])(
      "rejects the value %s",
      (value) => expect(rule.validate(value)).toBe(false),
    );

    it.each([NaN, Infinity, -Infinity])("rejects a limit of %s", (limit) => {
      expect(() => new MaxValueRule(limit)).toThrow();
    });
  });

  describe("OneOfRule", () => {
    it("compares allowed values without coercion", () => {
      const rule = new OneOfRule(["draft", 1, false]);

      expect(rule.validate("draft")).toBe(true);
      expect(rule.validate(1)).toBe(true);
      expect(rule.validate(false)).toBe(true);
      expect(rule.validate("1")).toBe(false);
      expect(rule.validate("published")).toBe(false);
    });

    it("matches NaN and distinguishes signed zeros", () => {
      const rule = new OneOfRule([NaN, 0]);

      expect(rule.validate(NaN)).toBe(true);
      expect(rule.validate(-0)).toBe(false);
    });

    it("keeps the original allowed values when the input list changes", () => {
      const allowedValues = ["draft"];
      const rule = new OneOfRule(allowedValues);

      allowedValues[0] = "published";

      expect(rule.validate("draft")).toBe(true);
      expect(rule.validate("published")).toBe(false);
    });

    it("rejects an empty list of allowed values", () => {
      expect(() => new OneOfRule([])).toThrow();
    });
  });

  describe("PatternRule", () => {
    it("checks strings against the configured pattern and flags", () => {
      const rule = new PatternRule(/^ab\d+$/i);

      expect(rule.validate("AB12")).toBe(true);
      expect(rule.validate("ab")).toBe(false);
      expect(rule.validate(12)).toBe(false);
    });

    it.each([/^ab/g, /^ab/y])("reuses the pattern %s across calls", (pattern) => {
      const rule = new PatternRule(pattern);

      expect(rule.validate("ab")).toBe(true);
      expect(rule.validate("ab")).toBe(true);
      expect(pattern.lastIndex).toBe(0);
    });
  });

  describe("UniqueItemsRule", () => {
    const rule = new UniqueItemsRule();

    it("accepts empty arrays and distinct values without coercion", () => {
      expect(rule.validate([])).toBe(true);
      expect(rule.validate([1, "1", false])).toBe(true);
    });

    it("rejects duplicates, including repeated references and NaN", () => {
      const item = { id: 1 };

      expect(rule.validate(["a", "b", "a"])).toBe(false);
      expect(rule.validate([item, item])).toBe(false);
      expect(rule.validate([NaN, NaN])).toBe(false);
    });

    it("rejects values that are not arrays", () => {
      expect(rule.validate("abc")).toBe(false);
      expect(rule.validate(new Set([1, 2]))).toBe(false);
    });
  });

  describe("UrlRule", () => {
    const rule = new UrlRule();

    it.each(["http://example.com", "https://example.com/path?q=1"])(
      "accepts %s",
      (value) => expect(rule.validate(value)).toBe(true),
    );

    it.each(["ftp://example.com", "https://", "/path", "example.com", 123])(
      "rejects %s",
      (value) => expect(rule.validate(value)).toBe(false),
    );
  });

  it("reports rule names and configured messages through Validator", () => {
    const validator = new Validator();
    const schema = {
      tags: [
        new ArrayLengthRule(3, 5, "Add at least three tags"),
        new UniqueItemsRule("Tags must be unique"),
      ],
    };

    expect(validator.validate({ tags: ["a", "b", "c"] }, schema)).toEqual({
      valid: true,
      errors: [],
    });
    expect(validator.validate({ tags: ["a", "a"] }, schema)).toEqual({
      valid: false,
      errors: [
        { field: "tags", rule: "arrayLength", message: "Add at least three tags" },
        { field: "tags", rule: "uniqueItems", message: "Tags must be unique" },
      ],
    });
  });
});
