import type { ValidationResult } from "flexvalidate/contracts";
import type { Order } from "../order";
import { formatMoney, products } from "../order";

export function OrderSummary({
  order,
  result,
}: {
  order: Order;
  result: ValidationResult | null;
}) {
  const product = products[order.sku];
  const quantity = typeof order.quantity === "number" ? order.quantity : 0;
  const total = (product?.price ?? 0) * quantity;

  return (
    <aside className="summary" aria-live="polite">
      <div className="summary-kicker">
        RESUMO <span>●</span>
      </div>
      <h2>Seu pedido</h2>
      <div className="summary-product">
        <div className="product-art" aria-hidden="true">
          ✳
        </div>
        <div className="product-title">
          <strong>{product?.name ?? "Produto"}</strong>
          <span>Quantidade: {quantity}</span>
        </div>
        <strong>{formatMoney(product?.price ?? 0)}</strong>
      </div>
      <div className="summary-row">
        <span>Entrega</span>
        <strong>Calculada após validação</strong>
      </div>
      <div className="total-row">
        <span>Total estimado</span>
        <strong>{formatMoney(total)}</strong>
      </div>

      {result && <ValidationFeedback result={result} />}

      <div className="validation-note">
        <span>✳</span>
        <p>
          Este formulário combina regras nativas — e-mail, inteiros e valor
          mínimo — com validações próprias de CEP e estoque.
        </p>
      </div>
    </aside>
  );
}

function ValidationFeedback({ result }: { result: ValidationResult }) {
  const valid = result.valid;
  const issueCount = result.errors.length;

  return (
    <div className={`feedback ${valid ? "success" : "failure"}`} role="status">
      <span className="feedback-icon">{valid ? "✓" : "!"}</span>
      <div>
        <strong>{valid ? "Pedido validado" : "Revise os dados"}</strong>
        <p>
          {valid
            ? "Todos os campos passaram pelas regras do FlexValidate."
            : `${issueCount} ${issueCount === 1 ? "ajuste necessário" : "ajustes necessários"} antes de continuar.`}
        </p>
      </div>
    </div>
  );
}
