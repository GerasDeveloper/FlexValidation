"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Validator = void 0;
class Validator {
    validate(data, schema) {
        const errors = [];
        for (const field of Object.keys(schema)) {
            const rules = schema[field];
            if (!rules) {
                continue;
            }
            const value = data[field];
            const isEmpty = value === undefined ||
                value === null ||
                (typeof value === "string" &&
                    value.trim().length === 0);
            for (const rule of rules) {
                if (isEmpty && rule.name !== "required") {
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
exports.Validator = Validator;
