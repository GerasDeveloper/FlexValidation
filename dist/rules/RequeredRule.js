"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequiredRule = void 0;
class RequiredRule {
    name = "required";
    message = "Campo obrigatório";
    validate(value) {
        if (value === null || value === undefined) {
            return false;
        }
        if (typeof value === "string") {
            return value.trim().length > 0;
        }
        return true;
    }
}
exports.RequiredRule = RequiredRule;
