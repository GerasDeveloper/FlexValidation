const assert = require("node:assert/strict");
const { Validator } = require("flexvalidate");
const {
  DateRule,
  EmailRule,
  IntegerRule,
  MaxValueRule,
  MinValueRule,
  RequiredRule,
} = require("flexvalidate/rules");
const { FutureCheckinRule, CheckoutAfterCheckinRule } = require("./domain-rules.js");

const validator = new Validator();

function validateReservation(reservation, referenceDate) {
  return validator.validate(reservation, {
    email: [new RequiredRule(), new EmailRule()],
    guests: [
      new RequiredRule(),
      new IntegerRule(),
      new MinValueRule(1),
      new MaxValueRule(4),
    ],
    checkin: [new RequiredRule(), new DateRule(), new FutureCheckinRule(referenceDate)],
    checkout: [
      new RequiredRule(),
      new DateRule(),
      new CheckoutAfterCheckinRule(reservation.checkin),
    ],
  });
}

// Uma data fixa torna a demonstração reproduzível em qualquer dia.
const referenceDate = "2030-06-01";
const reservation = {
  email: "ana@example.com",
  guests: 4,
  checkin: "2030-06-10",
  checkout: "2030-06-12",
};

const valid = validateReservation(reservation, referenceDate);
const invalid = validateReservation(
  { ...reservation, guests: 5, checkin: referenceDate, checkout: referenceDate },
  referenceDate,
);

assert.equal(valid.valid, true);
assert.equal(invalid.valid, false);
assert.deepEqual(invalid.errors.map(({ rule }) => rule), [
  "max",
  "futureCheckin",
  "checkoutAfterCheckin",
]);

console.log("Reserva válida:", valid);
console.log("Reserva inválida:", invalid);
