import { describe, expect, it } from "vitest";

import { Validator } from "../src/core/Validator";
import { RequiredRule } from "../src/rules/RequiredRule";

describe("Validator", () => {
  const validator = new Validator();

  it("deve aceitar dados válidos", () => {
    const result = validator.validate(
      { nome: "Carlos" },
      { nome: [new RequiredRule()] },
    );

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("deve rejeitar campos vazios", () => {
    const result = validator.validate(
      { nome: "   " },
      { nome: [new RequiredRule()] },
    );

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual([
      {
        field: "nome",
        rule: "required",
        message: "Campo obrigatório",
      },
    ]);
  });

  it("deve aceitar zero como valor presente", () => {
    const result = validator.validate(
      { quantidade: 0 },
      { quantidade: [new RequiredRule()] },
    );

    expect(result.valid).toBe(true);
  });
});
