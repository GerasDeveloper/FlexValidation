import { describe, expect, it } from "vitest";

import {
  EmailRule,
  MinLengthRule,
  MinValueRule,
  RequiredRule,
  Validator,
} from "../src";

describe("Campos opcionais", () => {
  const validator = new Validator();

  it("deve aceitar campo opcional ausente", () => {
    const result = validator.validate(
      {},
      { email: [new EmailRule()] },
    );

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("deve aceitar campo opcional null", () => {
    const result = validator.validate(
      { email: null },
      { email: [new EmailRule()] },
    );

    expect(result.valid).toBe(true);
  });

  it("deve validar string vazia em campo opcional", () => {
    const result = validator.validate(
      { email: "" },
      { email: [new EmailRule()] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors[0].rule).toBe("email");
  });

  it("deve validar espaços em branco em campo opcional", () => {
    const result = validator.validate(
      { email: "   " },
      { email: [new EmailRule()] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors[0].rule).toBe("email");
  });

  it("deve rejeitar campo obrigatório ausente", () => {
    const result = validator.validate(
      {},
      {
        nome: [
          new RequiredRule(),
          new MinLengthRule(3),
        ],
      },
    );

    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0].rule).toBe("required");
  });

  it("deve rejeitar e-mail opcional preenchido incorretamente", () => {
    const result = validator.validate(
      { email: "invalido" },
      { email: [new EmailRule()] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors[0].rule).toBe("email");
  });

  it("deve validar valores numéricos presentes", () => {
    const result = validator.validate(
      { idade: 0 },
      { idade: [new MinValueRule(18)] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors[0].rule).toBe("min");
  });

  it("deve executar todas as regras quando string obrigatória está vazia", () => {
    const result = validator.validate(
      { email: "" },
      {
        email: [
          new RequiredRule(),
          new EmailRule(),
        ],
      },
    );

    expect(result.errors).toEqual([
      {
        field: "email",
        rule: "required",
        message: "Campo obrigatório",
      },
      {
        field: "email",
        rule: "email",
        message: "E-mail inválido",
      },
    ]);
  });

  it("deve pular regras comuns quando o valor é undefined ou null", () => {
    const missing = validator.validate(
      { email: undefined },
      { email: [new EmailRule()] },
    );
    const nullValue = validator.validate(
      { email: null },
      { email: [new EmailRule()] },
    );

    expect(missing.valid).toBe(true);
    expect(nullValue.valid).toBe(true);
  });
});
