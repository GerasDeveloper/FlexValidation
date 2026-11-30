import type { ValidationRule } from "../contracts/ValidationRule";

export class PatternRule implements ValidationRule {
  readonly name = "pattern";
  readonly message: string;
  private readonly pattern: RegExp;

  constructor(pattern: RegExp, message = "Formato inválido") {
    this.pattern = new RegExp(pattern.source, pattern.flags);
    this.message = message;
  }

  validate(value: unknown): boolean {
    if (typeof value !== "string") {
      return false;
    }

    this.pattern.lastIndex = 0;
    return this.pattern.test(value);
  }
}
