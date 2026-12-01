import { Validator } from "flexvalidate";
import type { ValidationResult, ValidationSchema } from "flexvalidate/contracts";
import { OneOfRule, PatternRule, RequiredRule } from "flexvalidate/rules";
import { CnpjRule, CpfRule } from "./domain-rules.js";

interface Identity {
  type: "cpf" | "cnpj";
  document: string;
}

const validator = new Validator();

function validateIdentity(identity: Identity): ValidationResult {
  const documentRule =
    identity.type === "cpf" ? new CpfRule() : new CnpjRule();

  const schema: ValidationSchema<Identity> = {
    type: [new RequiredRule(), new OneOfRule(["cpf", "cnpj"])],
    document: [
      new RequiredRule("Informe o documento"),
      new PatternRule(
        /^[0-9A-Za-z.\/-]+$/,
        "Use apenas letras, números, ponto, barra e hífen",
      ),
      documentRule,
    ],
  };
  return validator.validate(identity, schema);
}

const identities: Identity[] = [
  { type: "cpf", document: "529.982.247-25" },
  { type: "cnpj", document: "12.ABC.345/01DE-35" },
  { type: "cpf", document: "529.982.247-26" },
];

for (const identity of identities) {
  console.log(identity, validateIdentity(identity));
}
