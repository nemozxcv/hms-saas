import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Consultations" };

export default function Page() {
  return (
    <ModuleView
      title="Consultations"
      eyebrow="Clinical care"
      description="A focused workspace for patient encounters, vitals, clinical notes and follow-up plans."
      icon="clipboard"
      stats={[{"value": "18", "label": "Consultations today", "note": "Completed and in progress"}, {"value": "05", "label": "In progress", "note": "Active clinical encounters"}, {"value": "07", "label": "Follow-ups", "note": "Patients to review"}]}
      features={["Patient encounter timeline", "Vitals and observations", "Symptoms and examination notes", "Diagnosis and treatment plan", "Follow-up recommendations"]}
    />
  );
}
