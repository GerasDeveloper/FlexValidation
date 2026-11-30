import { describe, expect, it } from "vitest";

import {
  Validator,
  type ValidationRule,
} from "../src";

describe("Tratamento de exceções do Validator", () => {
  const validator = new Validator();

  it("deve registrar erros quando a regra retorna false", () => {
    const rule: ValidationRule = {
      name: "custom",
      message: "Valor inválido",
      validate: () => false,
    };

    const result = validator.validate(
      { campo: "teste" },
      { campo: [rule] },
    );

    expect(result).toEqual({
      valid: false,
      errors: [
        {
          field: "campo",
          rule: "custom",
          message: "Valor inválido",
        },
      ],
    });
  });

  it("deve propagar exceções lançadas pelas regras", () => {
    const error = new Error("Falha interna na regra");

    const rule: ValidationRule = {
      name: "custom",
      message: "Valor inválido",
      validate: () => {
        throw error;
      },
    };

    expect(() =>
      validator.validate(
        { campo: "teste" },
        { campo: [rule] },
      ),
    ).toThrow(error);
  });

  it("não deve transformar exceções em erros de validação", () => {
    const rule: ValidationRule = {
      name: "custom",
      message: "Valor inválido",
      validate: () => {
        throw new TypeError("Erro de programação");
      },
    };

    expect(() =>
      validator.validate(
        { campo: "teste" },
        { campo: [rule] },
      ),
    ).toThrow(TypeError);
  });

  it("deve continuar processando regras que retornam false", () => {
    const firstRule: ValidationRule = {
      name: "first",
      message: "Primeiro erro",
      validate: () => false,
    };

    const secondRule: ValidationRule = {
      name: "second",
      message: "Segundo erro",
      validate: () => false,
    };

    const result = validator.validate(
      { campo: "teste" },
      { campo: [firstRule, secondRule] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(2);
    expect(result.errors.map((error) => error.rule)).toEqual([
      "first",
      "second",
    ]);
  });
});
