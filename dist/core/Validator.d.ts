import type { ValidationResult } from "../contracts/ValidationResult";
import type { ValidationSchema } from "../contracts/ValidationSchema";
export declare class Validator {
    validate<T extends object>(data: T, schema: ValidationSchema<NoInfer<T>>): ValidationResult;
}
