import type { ValidationRule } from "flexvalidate/contracts";

function normalizedDocument(value: unknown): string {
  return typeof value === "string"
    ? value.toUpperCase().replace(/[./-]/g, "")
    : "";
}

function calculateCpfDigit(values: number[], firstWeight: number): number {
  const sum = values.reduce(
    (total, value, index) => total + Number(value) * (firstWeight - index),
    0,
  );
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

export class CpfRule implements ValidationRule {
  readonly name = "cpf";
  readonly message = "CPF inválido";

  validate(value: unknown): boolean {
    const digits = normalizedDocument(value);
    if (!/^\d{11}$/.test(digits) || /^([0-9])\1{10}$/.test(digits)) {
      return false;
    }

    const values = [...digits].map(Number);
    const firstDigit = calculateCpfDigit(values.slice(0, 9), 10);
    const secondDigit = calculateCpfDigit([...values.slice(0, 9), firstDigit], 11);
    return Number(values[9]) === firstDigit && Number(values[10]) === secondDigit;
  }
}

function calculateCnpjDigit(values: number[]): number {
  let weight = 2;
  let sum = 0;

  for (let index = values.length - 1; index >= 0; index -= 1) {
    sum += values[index] * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }

  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

export class CnpjRule implements ValidationRule {
  readonly name = "cnpj";
  readonly message = "CNPJ inválido";

  validate(value: unknown): boolean {
    const cnpj = normalizedDocument(value);
    if (!/^[A-Z0-9]{12}\d{2}$/.test(cnpj) || /^([A-Z0-9])\1{13}$/.test(cnpj)) {
      return false;
    }

    // Regra oficial: converter cada um dos 12 caracteres iniciais por ASCII - 48.
    const base = [...cnpj.slice(0, 12)].map((character) =>
      character.charCodeAt(0) - 48,
    );
    const firstDigit = calculateCnpjDigit(base);
    const secondDigit = calculateCnpjDigit([...base, firstDigit]);
    return cnpj.endsWith(`${firstDigit}${secondDigit}`);
  }
}


