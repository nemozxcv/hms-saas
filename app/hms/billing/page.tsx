import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Billing & Receipts" };

export default function Page() {
  return (
    <ModuleView
      title="Billing & Receipts"
      eyebrow="Finance"
      description="Track invoices, payments, collections, refunds and outstanding balances."
      icon="wallet"
      stats={[{"value": "₹1.28L", "label": "Collected today", "note": "Illustrative demo amount"}, {"value": "₹18,450", "label": "Outstanding", "note": "Across open invoices"}, {"value": "03", "label": "Refund requests", "note": "Pending review"}]}
      features={["Consultation and service invoices", "Cash, UPI and card payment modes", "Advance and partial payments", "Receipts and refunds", "Daily collection summaries"]}
    />
  );
}
