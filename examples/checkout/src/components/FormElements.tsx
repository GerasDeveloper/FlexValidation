import type { Order } from "../order";

export function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="heading">
      <span>{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export function FieldErrors({ messages }: { messages: string[] }) {
  return (
    <>
      {messages.map((message) => (
        <small className="error-message" key={message}>
          {message}
        </small>
      ))}
    </>
  );
}

export function PaymentMethodOption({
  title,
  description,
  value,
  selected,
  onSelect,
}: {
  title: string;
  description: string;
  value: Order["payment"];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <label className={`payment-option ${selected ? "selected" : ""}`}>
      <input
        type="radio"
        name="payment"
        value={value}
        checked={selected}
        onChange={onSelect}
      />
      <span className="radio-mark" />
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
    </label>
  );
}
