import type { ValidationRule } from "flexvalidate/contracts";

export class CepRule implements ValidationRule {
  readonly name = "cep";
  readonly message = "Informe um CEP com oito dígitos (00000-000 ou 00000000)";

  validate(value: unknown): boolean {
    return typeof value === "string" && /^\d{5}-?\d{3}$/.test(value);
  }
}

export class StockRule implements ValidationRule {
  readonly name = "stock";
  readonly message = "A quantidade solicitada excede o estoque disponível";

  constructor(private readonly available: number) {
  }

  validate(value: unknown): boolean {
    return typeof value === "number" && Number.isInteger(value) && value > 0 && value <= this.available;
  }
}
