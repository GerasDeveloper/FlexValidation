import type { ValidationRule } from "../contracts/ValidationRule";

export class OneOfRule implements ValidationRule {
  readonly name = "oneOf";
  readonly message: string;
  private readonly allowedValues: readonly unknown[];

  constructor(allowedValues: readonly unknown[], message?: string) {
    if (allowedValues.length === 0) {
      throw new Error("Informe pelo menos um valor permitido");
    }

    this.allowedValues = [...allowedValues];
    this.message =
      message ?? `O valor deve ser um destes: ${allowedValues.join(", ")}`;
  }

  validate(value: unknown): boolean {
    return this.allowedValues.some((allowedValue) =>
      Object.is(value, allowedValue),
    );
  }
}
