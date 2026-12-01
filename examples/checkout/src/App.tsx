import { useState, type FormEvent } from "react";
import type { ValidationResult } from "flexvalidate/contracts";
import { OrderForm } from "./components/OrderForm";
import { OrderSummary } from "./components/OrderSummary";
import { type Order } from "./order";
import { validateOrder } from "./validation/orderValidation";

const initialOrder: Order = {
  email: "",
  cep: "",
  sku: "CADERNO",
  quantity: 1,
  payment: "pix",
};

function App() {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [result, setResult] = useState<ValidationResult | null>(null);

  function updateOrder<K extends keyof Order>(field: K, value: Order[K]) {
    setOrder((current) => ({ ...current, [field]: value }));
    setResult(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(validateOrder(order));
  }

  return (
    <main className="shell">
      <section className="intro" id="top">
        <p className="eyebrow">FLEXVALIDATE · CHECKOUT</p>
        <h1>
          Seu pedido,
          <br />
          <span>sem complicação.</span>
        </h1>
      </section>

      <div className="layout">
        <OrderForm
          order={order}
          result={result}
          onOrderChange={updateOrder}
          onSubmit={handleSubmit}
        />
        <OrderSummary order={order} result={result} />
      </div>

      <footer>UM EXEMPLO DE INTEGRAÇÃO · FLEXVALIDATE</footer>
    </main>
  );
}

export default App;
