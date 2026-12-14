import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Doctors & Staff" };

export default function Page() {
  return (
    <ModuleView
      title="Doctors & Staff"
      eyebrow="People"
      description="Manage clinicians, departments, staff profiles, availability and duty schedules."
      icon="stethoscope"
      stats={[{"value": "12", "label": "Doctors", "note": "Across 4 departments"}, {"value": "08", "label": "On duty today", "note": "Current clinic roster"}, {"value": "03", "label": "On leave", "note": "Today’s approved leaves"}]}
      features={["Doctor profiles and qualifications", "Medical registration details", "Departments and specialisations", "Working hours and leave", "Consultation fee configuration"]}
    />
  );
}
