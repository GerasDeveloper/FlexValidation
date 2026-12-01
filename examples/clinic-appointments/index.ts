import { Validator } from "flexvalidate";
import type { ValidationResult, ValidationSchema } from "flexvalidate/contracts";
import { DateRule, EmailRule, MaxLengthRule, RequiredRule } from "flexvalidate/rules";
import { BrazilianPhoneRule, AppointmentAfterRule } from "./domain-rules.js";

interface Patient {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  appointmentDate: string;
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const validator = new Validator();

function validateAppointment(patient: Patient): ValidationResult {
  const schema: ValidationSchema<Patient> = {
    name: [new RequiredRule(), new MaxLengthRule(100)],
    email: [new RequiredRule(), new EmailRule()],
    phone: [new RequiredRule(), new BrazilianPhoneRule()],
    birthDate: [new RequiredRule(), new DateRule()],
    appointmentDate: [
      new RequiredRule(),
      new DateRule(),
      new AppointmentAfterRule(patient.birthDate),
    ],
  };
  return validator.validate(patient, schema);
}

const patient = {
  name: "Ana Lima",
  email: "ana@example.com",
  phone: "+55 (88) 91234-5678",
  birthDate: "1995-06-12",
  appointmentDate: "2030-04-18",
};

const valid = validateAppointment(patient);
const invalid = validateAppointment({
  ...patient,
  phone: "1234-5678",
  appointmentDate: patient.birthDate,
});

assert(valid.valid, "A consulta válida deveria passar");
assert(!invalid.valid, "A consulta inválida deveria falhar");
assert(
  invalid.errors.map(({ rule }) => rule).join(",") === "brazilianPhone,appointmentAfter",
  "Erros inesperados",
);

console.log("Consulta válida:", valid);
console.log("Consulta inválida:", invalid);
