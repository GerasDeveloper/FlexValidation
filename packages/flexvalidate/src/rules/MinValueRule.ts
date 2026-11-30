import type { ValidationRule } from "../contracts/ValidationRule";

export class MinValueRule implements ValidationRule {
  readonly name = "min";
  readonly message: string;

  constructor(
    private readonly minValue: number,
    message?: string,
  ) {
    if (!Number.isFinite(minValue)) {
      throw new Error("O valor mínimo deve ser finito");
    }

    this.message =
      message ?? `O valor mínimo permitido é ${minValue}`;
  }

  validate(value: unknown): boolean {
    return (
      typeof value === "number" &&
      Number.isFinite(value) &&
      value >= this.minValue
    );
  }
}
