import type { ValidationRule } from "../contracts/ValidationRule";

export class EmailRule implements ValidationRule {
  readonly name = "email";
  readonly message: string;

  constructor(message = "E-mail inválido") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    if (typeof value !== "string") {
      return false;
    }

    const email = value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
  }
}
