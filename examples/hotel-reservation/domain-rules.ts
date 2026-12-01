import type { ValidationRule } from "flexvalidate/contracts";
import { DateRule } from "flexvalidate/rules";

export class FutureCheckinRule implements ValidationRule {
  readonly name = "futureCheckin";
  readonly message = "O check-in deve ocorrer após a data de referência";

  constructor(private readonly referenceDate: string) {}

  validate(value: unknown): boolean {
    const date = new DateRule();
    return typeof value === "string" && date.validate(value) && date.validate(this.referenceDate) && value > this.referenceDate;
  }
}

export class CheckoutAfterCheckinRule implements ValidationRule {
  readonly name = "checkoutAfterCheckin";
  readonly message = "O check-out deve ocorrer após o check-in";

  constructor(private readonly checkin: string) {}

  validate(value: unknown): boolean {
    const date = new DateRule();
    return typeof value === "string" && date.validate(value) && date.validate(this.checkin) && value > this.checkin;
  }
}
