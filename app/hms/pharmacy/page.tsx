import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Pharmacy" };

export default function Page() {
  return (
    <ModuleView
      title="Pharmacy"
      eyebrow="Operations"
      description="Manage medicine catalogue, batches, stock, dispensing and supplier workflows."
      icon="pill"
      stats={[{"value": "1,248", "label": "Stock units", "note": "Across active products"}, {"value": "14", "label": "Low-stock items", "note": "Reorder attention needed"}, {"value": "08", "label": "Expiring batches", "note": "Within the next 60 days"}]}
      features={["Medicine and generic catalogue", "Batch and expiry tracking", "Purchases and suppliers", "Prescription dispensing", "Stock movement and alerts"]}
    />
  );
}
