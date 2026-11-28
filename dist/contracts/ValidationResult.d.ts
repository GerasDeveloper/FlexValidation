export interface ValidationError {
    field: string;
    rule: string;
    message: string;
}
export interface ValidationResult {
    valid: boolean;
    errors: ValidationError[];
}
