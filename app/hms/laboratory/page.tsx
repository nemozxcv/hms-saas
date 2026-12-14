import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Laboratory" };

export default function Page() {
  return (
    <ModuleView
      title="Laboratory"
      eyebrow="Diagnostics"
      description="Track test orders, sample collection, processing, verification and report delivery."
      icon="flask"
      stats={[{"value": "24", "label": "Orders today", "note": "Across all test categories"}, {"value": "09", "label": "Samples pending", "note": "Collection or processing"}, {"value": "06", "label": "Reports to verify", "note": "Awaiting authorised review"}]}
      features={["Test catalogue and pricing", "Lab order management", "Sample collection and tracking", "Result entry and verification", "Patient report delivery"]}
    />
  );
}
