import type { ValidationRule } from "../contracts/ValidationRule";

export class MaxValueRule implements ValidationRule {
  readonly name = "max";
  readonly message: string;

  constructor(
    private readonly maxValue: number,
    message?: string,
  ) {
    if (!Number.isFinite(maxValue)) {
      throw new Error("O valor máximo deve ser finito");
    }

    this.message = message ?? `O valor máximo permitido é ${maxValue}`;
  }

  validate(value: unknown): boolean {
    return (
      typeof value === "number" &&
      Number.isFinite(value) &&
      value <= this.maxValue
    );
  }
}
