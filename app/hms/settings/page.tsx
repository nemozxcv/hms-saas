import { ModuleView } from "@/components/hms/module-view";

export const metadata = { title: "Workspace Settings" };

export default function Page() {
  return (
    <ModuleView
      title="Workspace Settings"
      eyebrow="Administration"
      description="Configure the local demo workspace, organisation profile and operating preferences."
      icon="settings"
      stats={[{"value": "01", "label": "Organisation", "note": "Northstar Medical Centre"}, {"value": "04", "label": "Departments", "note": "Configured in demo data"}, {"value": "12", "label": "Staff profiles", "note": "Illustrative demo count"}]}
      features={["Organisation profile", "Branch and department setup", "Staff roles and permissions", "Notification preferences", "Data and privacy settings"]}
    />
  );
}
