import { EmailRule, RequiredRule } from "flexvalidate/rules";
import type { ValidationRule, ValidationSchema } from "flexvalidate/contracts";

const customRule: ValidationRule = {
  name: "custom",
  message: "Valor inválido",
  validate: (value) => typeof value === "string",
};

const schema: ValidationSchema<{ email: string }> = {
  email: [new RequiredRule(), new EmailRule(), customRule],
};

void schema;
