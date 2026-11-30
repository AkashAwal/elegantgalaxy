// Single source for order and warranty terms, so every page says the same thing.

export const ORDER_TERMS = [
  "All product payments must be made prepaid for the order to be delivered. Cash on Delivery (COD) is not accepted.",
  "Transit and logistics costs are paid by the customer.",
  "Elegant Galaxy is not at fault and not responsible for any loss of or damage to products caused by the logistics company.",
];

export const WARRANTY_TERMS = [
  "Within 1 year of the purchase date: full piece-to-piece replacement.",
  "After 1 year: you pay the cost of the damaged part, which is replaced with a new one.",
  "Shipping for warranty claims is paid by the customer.",
];

export const ORDER_ANSWER    = ORDER_TERMS.join(" ");
export const WARRANTY_ANSWER = WARRANTY_TERMS.join(" ");
