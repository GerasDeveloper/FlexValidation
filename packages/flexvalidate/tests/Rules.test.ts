import { describe, expect, it } from "vitest";

import {
  EmailRule,
  MinLengthRule,
  MinValueRule,
  RequiredRule,
  Validator,
} from "../src";

describe("Regras de validação", () => {
  const validator = new Validator();

  it("deve validar um e-mail correto", () => {
    const result = validator.validate(
      { email: "usuario@gmail.com" },
      { email: [new RequiredRule(), new EmailRule()] },
    );

    expect(result.valid).toBe(true);
  });

  it("deve rejeitar um e-mail inválido", () => {
    const result = validator.validate(
      { email: "email-invalido" },
      { email: [new EmailRule()] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors[0].rule).toBe("email");
  });

  it("deve respeitar o tamanho mínimo", () => {
    const result = validator.validate(
      { senha: "12345" },
      { senha: [new MinLengthRule(8)] },
    );

    expect(result.valid).toBe(false);
  });

  it("deve aceitar uma string com tamanho suficiente", () => {
    const result = validator.validate(
      { senha: "12345678" },
      { senha: [new MinLengthRule(8)] },
    );

    expect(result.valid).toBe(true);
  });

  it("deve rejeitar um valor menor que o mínimo", () => {
    const result = validator.validate(
      { idade: 16 },
      { idade: [new MinValueRule(18)] },
    );

    expect(result.valid).toBe(false);
  });

  it("deve aceitar um valor igual ao mínimo", () => {
    const result = validator.validate(
      { idade: 18 },
      { idade: [new MinValueRule(18)] },
    );

    expect(result.valid).toBe(true);
  });

  it("deve rejeitar valores numéricos inválidos", () => {
    const rule = new MinValueRule(18);

    expect(rule.validate(NaN)).toBe(false);
    expect(rule.validate(Infinity)).toBe(false);
    expect(rule.validate("20")).toBe(false);
  });

  it("deve impedir parâmetros de configuração inválidos", () => {
    expect(() => new MinLengthRule(-1)).toThrow();
    expect(() => new MinLengthRule(2.5)).toThrow();
    expect(() => new MinValueRule(Infinity)).toThrow();
  });
});
