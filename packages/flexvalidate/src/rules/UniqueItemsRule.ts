import type { ValidationRule } from "../contracts/ValidationRule";

export class UniqueItemsRule implements ValidationRule {
  readonly name = "uniqueItems";
  readonly message: string;

  constructor(message = "A lista não pode conter itens duplicados") {
    this.message = message;
  }

  validate(value: unknown): boolean {
    if (!Array.isArray(value)) {
      return false;
    }

    return new Set(value).size === value.length;
  }
}
