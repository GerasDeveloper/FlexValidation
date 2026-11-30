import type { ValidationRule } from "../contracts/ValidationRule";

export class BooleanRule implements ValidationRule {
  readonly name = "boolean";
  readonly message: string;

  constructor(message = "Deve ser verdadeiro ou falso") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    return typeof value === "boolean";
  }
}
