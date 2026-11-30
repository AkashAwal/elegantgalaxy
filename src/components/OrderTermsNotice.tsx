import { Info } from "lucide-react";
import { ORDER_TERMS } from "@/data/policies";

export default function OrderTermsNotice() {
  return (
    <div
      role="note"
      aria-label="Payment and shipping terms"
      style={{
        display:      "flex",
        alignItems:   "flex-start",
        gap:          12,
        padding:      "16px 20px",
        borderRadius: 12,
        background:   "#fff8e6",
        border:       "1px solid #f5deab",
        color:        "#7a5900",
      }}
    >
      <Info size={18} color="#9a6b00" style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <p style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 6 }}>
          Prepaid orders only - no Cash on Delivery
        </p>
        <ul style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {ORDER_TERMS.map((t) => (
            <li key={t} style={{ fontSize: 13.5, lineHeight: 1.55 }}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
