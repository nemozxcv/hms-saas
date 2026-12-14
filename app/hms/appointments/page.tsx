import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Appointments" };

export default function Page() {
  return (
    <ModuleView
      title="Appointments"
      eyebrow="Scheduling"
      description="Manage doctor calendars, appointment slots, walk-ins and follow-up visits."
      icon="calendar"
      stats={[{"value": "42", "label": "Appointments today", "note": "Across all doctors"}, {"value": "08", "label": "Waiting for check-in", "note": "Patients expected shortly"}, {"value": "06", "label": "Follow-ups due", "note": "Suggested next visits"}]}
      features={["Appointment calendar", "Doctor-wise availability", "Walk-in registration", "Reschedule and cancellation", "Automated reminders"]}
    />
  );
}
