import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HmsAppShell } from "@/components/hms/hms-app-shell";

export const metadata: Metadata = {
  title: {
    default: "HMS Workspace",
    template: "%s | HMS Workspace",
  },
  description: "Local-first hospital management workspace demo.",
};

export default function HmsLayout({ children }: { children: ReactNode }) {
  return <HmsAppShell>{children}</HmsAppShell>;
}
