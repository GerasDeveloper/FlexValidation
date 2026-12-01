const { DateRule } = require("flexvalidate/rules");

class BrazilianPhoneRule {
  name = "brazilianPhone";
  message = "Informe um telefone brasileiro com DDD";

  validate(value) {
    return (
      typeof value === "string" &&
      /^(?:\+55 ?)?(?:\([1-9]\d\) ?|[1-9]\d ?)(?:[2-5]\d{3}|9\d{4})-?\d{4}$/.test(value)
    );
  }
}

class AppointmentAfterRule {
  name = "appointmentAfter";
  message = "A consulta deve ocorrer após a data de nascimento";

  constructor(birthDate) {
    this.birthDate = birthDate;
  }

  validate(value) {
    const date = new DateRule();
    return date.validate(value) && date.validate(this.birthDate) && value > this.birthDate;
  }
}

module.exports = { BrazilianPhoneRule, AppointmentAfterRule };
