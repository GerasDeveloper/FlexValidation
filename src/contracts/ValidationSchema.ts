import type { ValidationRule } from "./ValidationRule";

export type ValidationSchema<
  T extends object = Record<string, unknown>,
> = {
  [K in keyof T]?: ValidationRule[];
};
