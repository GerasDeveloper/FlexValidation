const { DateRule } = require("flexvalidate/rules");

class FutureCheckinRule {
  name = "futureCheckin";
  message = "O check-in deve ocorrer após a data de referência";

  constructor(referenceDate) {
    this.referenceDate = referenceDate;
  }

  validate(value) {
    const date = new DateRule();
    return date.validate(value) && date.validate(this.referenceDate) && value > this.referenceDate;
  }
}

class CheckoutAfterCheckinRule {
  name = "checkoutAfterCheckin";
  message = "O check-out deve ocorrer após o check-in";

  constructor(checkin) {
    this.checkin = checkin;
  }

  validate(value) {
    const date = new DateRule();
    return date.validate(value) && date.validate(this.checkin) && value > this.checkin;
  }
}

module.exports = { FutureCheckinRule, CheckoutAfterCheckinRule };
