"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailRule = void 0;
class EmailRule {
    name = "email";
    message;
    constructor(message = "E-mail inválido") {
        this.message = message;
    }
    validate(value) {
        if (typeof value !== "string") {
            return false;
        }
        const email = value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}
exports.EmailRule = EmailRule;
