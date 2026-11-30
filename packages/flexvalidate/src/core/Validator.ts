import type { ValidationResult } from "../contracts/ValidationResult";
import type { ValidationSchema } from "../contracts/ValidationSchema";

export class Validator {
  validate<T extends object>(
    data: T,
    schema: ValidationSchema<NoInfer<T>>,
  ): ValidationResult {
    const errors: ValidationResult["errors"] = [];

    for (const field of Object.keys(schema) as Array<keyof T>) {
      const rules = schema[field];

      if (!rules) {
        continue;
      }

      const value: unknown = data[field];

      const isMissing = value === undefined || value === null;

      for (const rule of rules) {
        if (isMissing && rule.name !== "required") {
          continue;
        }

        const isValid = rule.validate(value);

        if (!isValid) {
          errors.push({
            field: String(field),
            rule: rule.name,
            message: rule.message,
          });
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
