import { Validator } from "flexvalidate";
import type { ValidationResult, ValidationSchema } from "flexvalidate/contracts";
import {
  DateRule,
  EmailRule,
  IntegerRule,
  MaxValueRule,
  MinValueRule,
  RequiredRule,
} from "flexvalidate/rules";
import { FutureCheckinRule, CheckoutAfterCheckinRule } from "./domain-rules.js";

interface Reservation {
  email: string;
  guests: number;
  checkin: string;
  checkout: string;
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const validator = new Validator();

function validateReservation(reservation: Reservation, referenceDate: string): ValidationResult {
  const schema: ValidationSchema<Reservation> = {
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
  };
  return validator.validate(reservation, schema);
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

assert(valid.valid, "A reserva válida deveria passar");
assert(!invalid.valid, "A reserva inválida deveria falhar");
assert(
  invalid.errors.map(({ rule }) => rule).join(",") === "max,futureCheckin,checkoutAfterCheckin",
  "Erros inesperados",
);

console.log("Reserva válida:", valid);
console.log("Reserva inválida:", invalid);
