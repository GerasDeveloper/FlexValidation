class CepRule {
  name = "cep";
  message = "Informe um CEP com oito dígitos (00000-000 ou 00000000)";

  validate(value) {
    return typeof value === "string" && /^\d{5}-?\d{3}$/.test(value);
  }
}

class StockRule {
  name = "stock";
  message = "A quantidade solicitada excede o estoque disponível";

  constructor(available) {
    this.available = available;
  }

  validate(value) {
    return Number.isInteger(value) && value > 0 && value <= this.available;
  }
}

module.exports = { CepRule, StockRule };
