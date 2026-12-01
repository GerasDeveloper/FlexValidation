import type { FormEvent } from "react";
import type { ValidationResult } from "flexvalidate/contracts";
import { formatMoney, products, type Order } from "../order";
import {
  FieldErrors,
  PaymentMethodOption,
  SectionHeading,
} from "./FormElements";

type OrderField = keyof Order;

interface OrderFormProps {
  order: Order;
  result: ValidationResult | null;
  onOrderChange: <K extends OrderField>(field: K, value: Order[K]) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function OrderForm({
  order,
  result,
  onOrderChange,
  onSubmit,
}: OrderFormProps) {
  function errorsFor(field: OrderField): string[] {
    return result?.errors
      .filter((error) => error.field === field)
      .map((error) => error.message) ?? [];
  }

  function fieldClass(field: OrderField): string {
    return errorsFor(field).length > 0 ? "field invalid" : "field";
  }

  const product = products[order.sku];

  return (
    <form className="card form-card" onSubmit={onSubmit} noValidate>
      <section className="form-section">
        <SectionHeading
          number="01"
          title="Seus dados"
          subtitle="Para onde enviamos as atualizações do pedido?"
        />
        <label className={fieldClass("email")}>
          <span>E-mail</span>
          <input
            type="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            value={order.email}
            aria-invalid={errorsFor("email").length > 0}
            onChange={(event) => onOrderChange("email", event.target.value)}
          />
          <FieldErrors messages={errorsFor("email")} />
        </label>
        <label className={fieldClass("cep")}>
          <span>CEP</span>
          <input
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            value={order.cep}
            aria-invalid={errorsFor("cep").length > 0}
            onChange={(event) => onOrderChange("cep", event.target.value)}
          />
          <FieldErrors messages={errorsFor("cep")} />
        </label>
      </section>

      <section className="form-section">
        <SectionHeading
          number="02"
          title="Seu pedido"
          subtitle="Escolha um item e a quantidade desejada."
        />
        <label className={fieldClass("sku")}>
          <span>Produto</span>
          <select
            value={order.sku}
            aria-invalid={errorsFor("sku").length > 0}
            onChange={(event) => onOrderChange("sku", event.target.value)}
          >
            {Object.entries(products).map(([sku, item]) => (
              <option value={sku} key={sku}>
                {item.name}
              </option>
            ))}
          </select>
          <FieldErrors messages={errorsFor("sku")} />
        </label>
        <div className="product-meta">
          <strong>
            {product ? formatMoney(product.price) : "Indisponível"}
          </strong>
          <span>{product?.stock ?? 0} unidades em estoque</span>
        </div>
        <label className={fieldClass("quantity")}>
          <span>Quantidade</span>
          <input
            type="number"
            min="1"
            step="1"
            value={order.quantity}
            aria-invalid={errorsFor("quantity").length > 0}
            onChange={(event) =>
              onOrderChange(
                "quantity",
                event.target.value === "" ? "" : Number(event.target.value),
              )
            }
          />
          <FieldErrors messages={errorsFor("quantity")} />
        </label>
      </section>

      <section className="form-section last-section">
        <SectionHeading
          number="03"
          title="Pagamento"
          subtitle="Como você prefere pagar?"
        />
        <fieldset className={fieldClass("payment")}>
          <legend className="sr-only">Forma de pagamento</legend>
          <PaymentMethodOption
            title="Pix"
            description="Aprovação instantânea"
            value="pix"
            selected={order.payment === "pix"}
            onSelect={() => onOrderChange("payment", "pix")}
          />
          <PaymentMethodOption
            title="Cartão"
            description="Crédito ou débito"
            value="cartao"
            selected={order.payment === "cartao"}
            onSelect={() => onOrderChange("payment", "cartao")}
          />
          <FieldErrors messages={errorsFor("payment")} />
        </fieldset>
      </section>

      <button className="submit" type="submit">
        Validar pedido <span aria-hidden="true">→</span>
      </button>
      <p className="fine-print">
        Demonstração local. Nenhum pagamento será processado.
      </p>
    </form>
  );
}
