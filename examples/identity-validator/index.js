const { Validator } = require("flexvalidate");
const {
  OneOfRule,
  PatternRule,
  RequiredRule,
} = require("flexvalidate/rules");
const { CnpjRule, CpfRule } = require("./domain-rules.js");

const validator = new Validator();

function validateIdentity(identity) {
  const documentRule =
    identity.type === "cpf" ? new CpfRule() : new CnpjRule();

  return validator.validate(identity, {
    type: [new RequiredRule(), new OneOfRule(["cpf", "cnpj"])],
    document: [
      new RequiredRule("Informe o documento"),
      new PatternRule(
        /^[0-9A-Za-z.\/-]+$/,
        "Use apenas letras, números, ponto, barra e hífen",
      ),
      documentRule,
    ],
  });
}

for (const identity of [
  { type: "cpf", document: "529.982.247-25" },
  { type: "cnpj", document: "12.ABC.345/01DE-35" },
  { type: "cpf", document: "529.982.247-26" },
]) {
  console.log(identity, validateIdentity(identity));
}
