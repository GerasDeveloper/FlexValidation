import type { ValidationRule } from "../contracts/ValidationRule";

export class MaxLengthRule implements ValidationRule {
  readonly name = "maxLength";
  readonly message: string;

  constructor(
    private readonly maxLength: number,
    message?: string,
  ) {
    if (!Number.isInteger(maxLength) || maxLength < 0) {
      throw new Error("O tamanho máximo deve ser um inteiro não negativo");
    }

    this.message = message ?? `Deve ter no máximo ${maxLength} caracteres`;
  }

  validate(value: unknown): boolean {
    return typeof value === "string" && value.length <= this.maxLength;
  }
}
