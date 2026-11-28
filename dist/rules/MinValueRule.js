"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinValueRule = void 0;
class MinValueRule {
    minValue;
    name = "min";
    message;
    constructor(minValue, message) {
        this.minValue = minValue;
        if (!Number.isFinite(minValue)) {
            throw new Error("O valor mínimo deve ser finito");
        }
        this.message =
            message ?? `O valor mínimo permitido é ${minValue}`;
    }
    validate(value) {
        return (typeof value === "number" &&
            Number.isFinite(value) &&
            value >= this.minValue);
    }
}
exports.MinValueRule = MinValueRule;
