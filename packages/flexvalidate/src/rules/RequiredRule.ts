import type { ValidationRule } from "../contracts/ValidationRule";

export class RequiredRule implements ValidationRule {
  readonly name = "required";
  readonly message: string;

  constructor(message = "Campo obrigatório") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    if (value === null || value === undefined) {
      return false;
    }

    if (typeof value === "string") {
      return value.trim().length > 0;
    }

    return true;
  }
}
