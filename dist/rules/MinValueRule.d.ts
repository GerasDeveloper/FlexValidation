import type { ValidationRule } from "../contracts/ValidationRule";
export declare class MinValueRule implements ValidationRule {
    private readonly minValue;
    readonly name = "min";
    readonly message: string;
    constructor(minValue: number, message?: string);
    validate(value: unknown): boolean;
}
