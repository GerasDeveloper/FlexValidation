const assert = require("node:assert/strict");
const { Validator } = require("flexvalidate");
const {
  EmailRule,
  IntegerRule,
  MinValueRule,
  OneOfRule,
  RequiredRule,
} = require("flexvalidate/rules");
const { CepRule, StockRule } = require("./domain-rules.js");

const validator = new Validator();
const stock = new Map([["CADERNO", 5], ["CANETA", 12]]);
const paymentMethods = ["pix", "cartao"];

function validateOrder(order) {
  return validator.validate(order, {
    email: [new RequiredRule(), new EmailRule()],
    cep: [new RequiredRule(), new CepRule()],
    sku: [new RequiredRule(), new OneOfRule([...stock.keys()])],
    quantity: [
      new RequiredRule(),
      new IntegerRule(),
      new MinValueRule(1),
      ...(stock.has(order.sku) ? [new StockRule(stock.get(order.sku))] : []),
    ],
    payment: [new RequiredRule(), new OneOfRule(paymentMethods)],
  });
}

const order = {
  email: "ana@example.com",
  cep: "63900-000",
  sku: "CADERNO",
  quantity: 5,
  payment: "pix",
};

const valid = validateOrder(order);
const invalid = validateOrder({ ...order, cep: "6390-000", quantity: 6 });

assert.equal(valid.valid, true);
assert.equal(invalid.valid, false);
assert.deepEqual(invalid.errors.map(({ rule }) => rule), ["cep", "stock"]);

console.log("Pedido válido:", valid);
console.log("Pedido inválido:", invalid);
