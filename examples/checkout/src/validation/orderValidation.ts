import { Validator } from "flexvalidate";
import type { ValidationResult, ValidationSchema } from "flexvalidate/contracts";
import {
  EmailRule,
  IntegerRule,
  MinValueRule,
  OneOfRule,
  RequiredRule,
} from "flexvalidate/rules";
import { CepRule, StockRule } from "../../domain-rules.js";
import { paymentMethods, products, type Order } from "../order";

const validator = new Validator();

export function validateOrder(order: Order): ValidationResult {
  const product = products[order.sku];
  const schema: ValidationSchema<Order> = {
    email: [new RequiredRule(), new EmailRule()],
    cep: [new RequiredRule(), new CepRule()],
    sku: [new RequiredRule(), new OneOfRule(Object.keys(products))],
    quantity: [
      new RequiredRule(),
      new IntegerRule(),
      new MinValueRule(1),
      ...(product && typeof order.quantity === "number"
        ? [new StockRule(product.stock)]
        : []),
    ],
    payment: [new RequiredRule(), new OneOfRule(paymentMethods)],
  };

  return validator.validate(order, schema);
}
