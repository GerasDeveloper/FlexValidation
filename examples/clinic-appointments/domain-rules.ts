import type { ValidationRule } from "flexvalidate/contracts";
import { DateRule } from "flexvalidate/rules";

export class BrazilianPhoneRule implements ValidationRule {
  readonly name = "brazilianPhone";
  readonly message = "Informe um telefone brasileiro com DDD";

  validate(value: unknown): boolean {
    return (
      typeof value === "string" &&
      /^(?:\+55 ?)?(?:\([1-9]\d\) ?|[1-9]\d ?)(?:[2-5]\d{3}|9\d{4})-?\d{4}$/.test(value)
    );
  }
}

export class AppointmentAfterRule implements ValidationRule {
  readonly name = "appointmentAfter";
  readonly message = "A consulta deve ocorrer após a data de nascimento";

  constructor(private readonly birthDate: string) {}

  validate(value: unknown): boolean {
    const date = new DateRule();
    return typeof value === "string" && date.validate(value) && date.validate(this.birthDate) && value > this.birthDate;
  }
}
