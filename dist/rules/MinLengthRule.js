"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinLengthRule = void 0;
class MinLengthRule {
    minLength;
    name = "minLength";
    message;
    constructor(minLength, message) {
        this.minLength = minLength;
        if (!Number.isInteger(minLength) || minLength < 0) {
            throw new Error("O tamanho mínimo deve ser um inteiro não negativo");
        }
        this.message =
            message ?? `Deve ter no mínimo ${minLength} caracteres`;
    }
    validate(value) {
        return (typeof value === "string" &&
            value.length >= this.minLength);
    }
}
exports.MinLengthRule = MinLengthRule;
