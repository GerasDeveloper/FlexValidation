import type { ValidationRule } from "../contracts/ValidationRule";

export class ArrayLengthRule implements ValidationRule {
  readonly name = "arrayLength";
  readonly message: string;

  constructor(
    private readonly minLength = 0,
    private readonly maxLength = Infinity,
    message?: string,
  ) {
    if (!Number.isInteger(minLength) || minLength < 0) {
      throw new Error(
        "O tamanho mínimo da lista deve ser um inteiro não negativo",
      );
    }

    if (
      maxLength !== Infinity &&
      (!Number.isInteger(maxLength) || maxLength < 0)
    ) {
      throw new Error(
        "O tamanho máximo da lista deve ser um inteiro não negativo",
      );
    }

    if (maxLength < minLength) {
      throw new Error("O tamanho máximo da lista não pode ser menor que o mínimo");
    }

    this.message =
      message ??
      (maxLength === Infinity
        ? `A lista deve conter pelo menos ${minLength} itens`
        : `A lista deve conter entre ${minLength} e ${maxLength} itens`);
  }

  validate(value: unknown): boolean {
    return (
      Array.isArray(value) &&
      value.length >= this.minLength &&
      value.length <= this.maxLength
    );
  }
}
