import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Reports & Analytics" };

export default function Page() {
  return (
    <ModuleView
      title="Reports & Analytics"
      eyebrow="Insights"
      description="Review operational performance across appointments, consultations, collections and services."
      icon="chart"
      stats={[{"value": "2,840", "label": "Total patients", "note": "Illustrative demo count"}, {"value": "92%", "label": "Appointment attendance", "note": "Illustrative demo rate"}, {"value": "₹8.6L", "label": "Monthly collections", "note": "Illustrative demo amount"}]}
      features={["Patient growth and visit trends", "Doctor utilisation", "Appointment attendance", "Revenue and collections", "Department performance"]}
    />
  );
}
