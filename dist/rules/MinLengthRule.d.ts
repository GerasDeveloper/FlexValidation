import type { ValidationRule } from "../contracts/ValidationRule";
export declare class MinLengthRule implements ValidationRule {
    private readonly minLength;
    readonly name = "minLength";
    readonly message: string;
    constructor(minLength: number, message?: string);
    validate(value: unknown): boolean;
}
