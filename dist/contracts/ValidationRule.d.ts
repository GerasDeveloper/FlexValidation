export interface ValidationRule {
    name: string;
    validate(value: unknown): boolean;
    message: string;
}
