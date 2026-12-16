import { ORDER_ANSWER, WARRANTY_ANSWER } from "@/data/policies";

/** The five core FAQs. Single source for the homepage, /contact, /faq and the FAQ structured data. */
export const CORE_FAQS = [
  {
    q: "What warranty do Elegant Galaxy products come with?",
    a: WARRANTY_ANSWER,
  },
  {
    q: "How do I get my product repaired?",
    a: "All repairs are handled in-house by our own factory technicians. Contact the retailer you bought from, or reach our customer care team directly, and we'll walk you through the process.",
  },
  {
    q: "What are your payment and shipping terms?",
    a: ORDER_ANSWER,
  },
  {
    q: "How long does delivery take?",
    a: "Most metro cities receive delivery within 2–4 business days. Other locations typically take 5–7 business days. All orders are fully tracked from dispatch to doorstep.",
  },
  {
    q: "Are your products ISI certified?",
    a: "Yes - all Elegant Galaxy products are ISI certified by the Bureau of Indian Standards, meeting the highest safety and quality benchmarks in the country.",
  },
];
