import type { ValidationRule } from "../contracts/ValidationRule";
export declare class EmailRule implements ValidationRule {
    readonly name = "email";
    readonly message: string;
    constructor(message?: string);
    validate(value: unknown): boolean;
}
