import { describe, expect, it } from "vitest";

import {
  Validator,
  RequiredRule,
  EmailRule,
  MinLengthRule,
  MinValueRule,
} from "../src";

describe("Mensagens personalizadas", () => {
  const validator = new Validator();

  it("deve personalizar a mensagem de campo obrigatório", () => {
    const result = validator.validate(
      { nome: "" },
      {
        nome: [
          new RequiredRule("O nome é obrigatório"),
        ],
      },
    );

    expect(result.errors[0].message).toBe(
      "O nome é obrigatório",
    );
  });

  it("deve personalizar a mensagem de e-mail", () => {
    const result = validator.validate(
      { email: "invalido" },
      {
        email: [
          new EmailRule("Informe um e-mail válido"),
        ],
      },
    );

    expect(result.errors[0].message).toBe(
      "Informe um e-mail válido",
    );
  });

  it("deve personalizar a mensagem de tamanho mínimo", () => {
    const result = validator.validate(
      { senha: "123" },
      {
        senha: [
          new MinLengthRule(
            8,
            "A senha deve conter pelo menos 8 caracteres",
          ),
        ],
      },
    );

    expect(result.errors[0].message).toBe(
      "A senha deve conter pelo menos 8 caracteres",
    );
  });

  it("deve personalizar a mensagem de valor mínimo", () => {
    const result = validator.validate(
      { idade: 16 },
      {
        idade: [
          new MinValueRule(
            18,
            "Você precisa ter pelo menos 18 anos",
          ),
        ],
      },
    );

    expect(result.errors[0].message).toBe(
      "Você precisa ter pelo menos 18 anos",
    );
  });

  it("deve manter a mensagem padrão de RequiredRule", () => {
    const rule = new RequiredRule();

    expect(rule.message).toBe("Campo obrigatório");
  });

  it("deve manter a mensagem padrão de EmailRule", () => {
    const rule = new EmailRule();

    expect(rule.message).toBe("E-mail inválido");
  });

  it("deve manter a mensagem padrão de MinLengthRule", () => {
    const rule = new MinLengthRule(8);

    expect(rule.message).toBe(
      "Deve ter no mínimo 8 caracteres",
    );
  });

  it("deve manter a mensagem padrão de MinValueRule", () => {
    const rule = new MinValueRule(18);

    expect(rule.message).toBe(
      "O valor mínimo permitido é 18",
    );
  });
});
