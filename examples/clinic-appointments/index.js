const assert = require("node:assert/strict");
const { Validator } = require("flexvalidate");
const { DateRule, EmailRule, MaxLengthRule, RequiredRule } = require("flexvalidate/rules");
const { BrazilianPhoneRule, AppointmentAfterRule } = require("./domain-rules.js");

const validator = new Validator();

function validateAppointment(patient) {
  return validator.validate(patient, {
    name: [new RequiredRule(), new MaxLengthRule(100)],
    email: [new RequiredRule(), new EmailRule()],
    phone: [new RequiredRule(), new BrazilianPhoneRule()],
    birthDate: [new RequiredRule(), new DateRule()],
    appointmentDate: [
      new RequiredRule(),
      new DateRule(),
      new AppointmentAfterRule(patient.birthDate),
    ],
  });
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

assert.equal(valid.valid, true);
assert.equal(invalid.valid, false);
assert.deepEqual(invalid.errors.map(({ rule }) => rule), [
  "brazilianPhone",
  "appointmentAfter",
]);

console.log("Consulta válida:", valid);
console.log("Consulta inválida:", invalid);
