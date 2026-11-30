import type { ValidationRule } from "../contracts/ValidationRule";

export class MinLengthRule implements ValidationRule {
  readonly name = "minLength";
  readonly message: string;

  constructor(
    private readonly minLength: number,
    message?: string,
  ) {
    if (!Number.isInteger(minLength) || minLength < 0) {
      throw new Error(
        "O tamanho mínimo deve ser um inteiro não negativo",
      );
    }

    this.message =
      message ?? `Deve ter no mínimo ${minLength} caracteres`;
  }

  validate(value: unknown): boolean {
    return (
      typeof value === "string" &&
      value.length >= this.minLength
    );
  }
}
