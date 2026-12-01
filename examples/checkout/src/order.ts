export interface Order {
  email: string;
  cep: string;
  sku: string;
  quantity: number | string;
  payment: "pix" | "cartao";
}

export interface Product {
  name: string;
  price: number;
  stock: number;
}

export const products: Record<string, Product> = {
  CADERNO: { name: "Caderno pontilhado", price: 32.9, stock: 5 },
  CANETA: { name: "Caneta gel preta", price: 8.5, stock: 12 },
};

export const paymentMethods: Order["payment"][] = ["pix", "cartao"];

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
