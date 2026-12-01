import { Validator } from "flexvalidate";
import type { ValidationResult, ValidationSchema } from "flexvalidate/contracts";
import {
  EmailRule,
  IntegerRule,
  MinValueRule,
  OneOfRule,
  RequiredRule,
} from "flexvalidate/rules";
import { CepRule, StockRule } from "./domain-rules.js";

interface Order {
  email: string;
  cep: string;
  sku: string;
  quantity: number;
  payment: "pix" | "cartao";
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const validator = new Validator();
const stock = new Map([["CADERNO", 5], ["CANETA", 12]]);
const paymentMethods: Order["payment"][] = ["pix", "cartao"];

function validateOrder(order: Order): ValidationResult {
  const available = stock.get(order.sku);
  const schema: ValidationSchema<Order> = {
    email: [new RequiredRule(), new EmailRule()],
    cep: [new RequiredRule(), new CepRule()],
    sku: [new RequiredRule(), new OneOfRule([...stock.keys()])],
    quantity: [
      new RequiredRule(),
      new IntegerRule(),
      new MinValueRule(1),
      ...(available !== undefined ? [new StockRule(available)] : []),
    ],
    payment: [new RequiredRule(), new OneOfRule(paymentMethods)],
  };
  return validator.validate(order, schema);
}

const order: Order = {
  email: "ana@example.com",
  cep: "63900-000",
  sku: "CADERNO",
  quantity: 5,
  payment: "pix",
};

const valid = validateOrder(order);
const invalid = validateOrder({ ...order, cep: "6390-000", quantity: 6 });

assert(valid.valid, "O pedido válido deveria passar");
assert(!invalid.valid, "O pedido inválido deveria falhar");
assert(invalid.errors.map(({ rule }) => rule).join(",") === "cep,stock", "Erros inesperados");

console.log("Pedido válido:", valid);
console.log("Pedido inválido:", invalid);
