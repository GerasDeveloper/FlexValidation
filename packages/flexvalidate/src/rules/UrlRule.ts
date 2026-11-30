import type { ValidationRule } from "../contracts/ValidationRule";

export class UrlRule implements ValidationRule {
  readonly name = "url";
  readonly message: string;

  constructor(message = "URL inválida") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    if (typeof value !== "string") {
      return false;
    }

    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }
}
