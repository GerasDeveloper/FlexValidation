import type { ValidationRule } from "../contracts/ValidationRule";
export declare class RequiredRule implements ValidationRule {
    readonly name = "required";
    readonly message = "Campo obrigat\u00F3rio";
    validate(value: unknown): boolean;
}
