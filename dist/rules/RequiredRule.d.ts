import type { ValidationRule } from "../contracts/ValidationRule";
export declare class RequiredRule implements ValidationRule {
    readonly name = "required";
    readonly message: string;
    constructor(message?: string);
    validate(value: unknown): boolean;
}
