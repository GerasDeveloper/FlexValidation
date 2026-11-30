import { describe, expect, it } from "vitest";

import {
  Validator,
  RequiredRule,
  EmailRule,
  MinValueRule,
  type ValidationSchema,
} from "../src";

interface Usuario {
  nome: string;
  email: string;
  idade: number;
}

describe("Schemas tipados", () => {
  const validator = new Validator();

  it("deve validar dados utilizando um schema tipado", () => {
    const usuario: Usuario = {
      nome: "Carlos",
      email: "carlos@gmail.com",
      idade: 20,
    };

    const schema: ValidationSchema<Usuario> = {
      nome: [new RequiredRule()],
      email: [new EmailRule()],
      idade: [new MinValueRule(18)],
    };

    const result = validator.validate(usuario, schema);

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("deve identificar erros usando um schema tipado", () => {
    const usuario: Usuario = {
      nome: "",
      email: "invalido",
      idade: 16,
    };

    const schema: ValidationSchema<Usuario> = {
      nome: [new RequiredRule()],
      email: [new EmailRule()],
      idade: [new MinValueRule(18)],
    };

    const result = validator.validate(usuario, schema);

    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(3);
  });

  it("deve permitir schemas parciais", () => {
    const usuario: Usuario = {
      nome: "Carlos",
      email: "carlos@gmail.com",
      idade: 20,
    };

    const schema: ValidationSchema<Usuario> = {
      email: [new EmailRule()],
    };

    const result = validator.validate(usuario, schema);

    expect(result.valid).toBe(true);
  });

  it("deve manter compatibilidade com objetos sem interface", () => {
    const result = validator.validate(
      { nome: "Carlos" },
      { nome: [new RequiredRule()] },
    );

    expect(result.valid).toBe(true);
  });
});
