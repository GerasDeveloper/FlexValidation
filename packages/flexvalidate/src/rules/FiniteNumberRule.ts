import type { ValidationRule } from "../contracts/ValidationRule";

export class FiniteNumberRule implements ValidationRule {
  readonly name = "number";
  readonly message: string;

  constructor(message = "Deve ser um número finito") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    return typeof value === "number" && Number.isFinite(value);
  }
}
