import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Prescriptions" };

export default function Page() {
  return (
    <ModuleView
      title="Prescriptions"
      eyebrow="Clinical care"
      description="Create and review structured prescriptions with medicine, dosage and instruction details."
      icon="file"
      stats={[{"value": "16", "label": "Created today", "note": "Across all doctors"}, {"value": "04", "label": "Drafts", "note": "Awaiting doctor completion"}, {"value": "12", "label": "Issued", "note": "Ready for patient access"}]}
      features={["Medicine catalogue", "Dosage and frequency builder", "Duration and administration instructions", "Printable prescription layout", "Prescription history"]}
    />
  );
}
