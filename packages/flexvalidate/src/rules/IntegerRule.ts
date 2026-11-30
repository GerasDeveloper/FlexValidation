import type { ValidationRule } from "../contracts/ValidationRule";

export class IntegerRule implements ValidationRule {
  readonly name = "integer";
  readonly message: string;

  constructor(message = "Deve ser um número inteiro") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    return typeof value === "number" && Number.isSafeInteger(value);
  }
}
