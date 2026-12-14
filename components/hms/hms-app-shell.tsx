"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { HmsIcon, type HmsIconName } from "@/components/hms/hms-icons";
import styles from "./hms.module.css";

type NavItem = { label: string; href: string; icon: HmsIconName };
type NavGroup = { label?: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  { items: [{ label: "Overview", href: "/hms", icon: "grid" }] },
  { label: "Care management", items: [
    { label: "Patients", href: "/hms/patients", icon: "users" },
    { label: "Appointments", href: "/hms/appointments", icon: "calendar" },
    { label: "Doctors & staff", href: "/hms/doctors", icon: "stethoscope" },
    { label: "Consultations", href: "/hms/consultations", icon: "clipboard" },
    { label: "Prescriptions", href: "/hms/prescriptions", icon: "file" },
  ] },
  { label: "Operations", items: [
    { label: "Laboratory", href: "/hms/laboratory", icon: "flask" },
    { label: "Pharmacy", href: "/hms/pharmacy", icon: "pill" },
    { label: "Billing & receipts", href: "/hms/billing", icon: "wallet" },
  ] },
  { label: "Management", items: [
    { label: "Reports & analytics", href: "/hms/reports", icon: "chart" },
    { label: "Settings", href: "/hms/settings", icon: "settings" },
  ] },
];

export function HmsAppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className={styles.appFrame}>
      {mobileOpen && <button className={styles.mobileScrim} aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.brand}>
          <div className={styles.brandMark}><HmsIcon name="hospital" size={21} /></div>
          <div className={styles.brandText}>
            <strong>northstar</strong>
            <span>HEALTH SYSTEMS</span>
          </div>
          <button className={styles.mobileClose} aria-label="Close navigation" onClick={() => setMobileOpen(false)}><HmsIcon name="close" /></button>
        </div>

        <button className={styles.orgSwitcher} type="button">
          <span className={styles.orgAvatar}><HmsIcon name="hospital" size={17} /></span>
          <span className={styles.orgDetails}><strong>Northstar Medical</strong><small>Clinic workspace</small></span>
          <span className={styles.orgChevron}>⌄</span>
        </button>

        <div className={styles.sidebarScroll}>
          {navGroups.map((group, index) => (
            <div className={styles.navGroup} key={group.label ?? `group-${index}`}>
              {group.label && <div className={styles.navLabel}>{group.label}</div>}
              {group.items.map((item) => {
                const active = item.href === "/hms" ? pathname === "/hms" : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`${styles.navItem} ${active ? styles.navItemActive : ""}`}
                  >
                    <HmsIcon name={item.icon} size={18} />
                    <span>{item.label}</span>
                    {item.href === "/hms/appointments" && <span className={styles.navCount}>8</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className={styles.sidebarBottom}>
          <div className={styles.supportCard}>
            <div className={styles.supportIcon}><HmsIcon name="sparkles" size={17} /></div>
            <strong>Need a hand?</strong>
            <p>Your workspace is running in local demo mode.</p>
            <span className={styles.supportLink}>Explore the workspace <HmsIcon name="arrow-up" size={13} /></span>
          </div>
          <div className={styles.profileRow}>
            <div className={styles.profileAvatar}>AK</div>
            <div className={styles.profileInfo}><strong>Admin Kumar</strong><span>Clinic administrator</span></div>
            <button className={styles.iconButtonSmall} aria-label="Profile options"><HmsIcon name="more" /></button>
          </div>
        </div>
      </aside>

      <main className={styles.mainArea}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button className={styles.mobileMenu} aria-label="Open navigation" onClick={() => setMobileOpen(true)}><HmsIcon name="menu" /></button>
            <div className={styles.breadcrumb}><span>Workspace</span><HmsIcon name="chevron" size={13} /><strong>{getCurrentLabel(pathname)}</strong></div>
          </div>
          <div className={styles.topbarActions}>
            <div className={styles.demoPill}><span /> Local demo</div>
            <button className={styles.topSearch} onClick={() => setSearchOpen((value) => !value)}><HmsIcon name="search" size={16} /><span>Quick search</span><kbd>⌘ K</kbd></button>
            <button className={styles.topIconButton} aria-label="Notifications"><HmsIcon name="bell" size={18} /><i /></button>
            <div className={styles.topDivider} />
            <div className={styles.topUser}><div className={styles.topUserAvatar}>AK</div><span>Admin</span></div>
          </div>
        </header>

        {searchOpen && (
          <div className={styles.searchPopover}>
            <div className={styles.searchPopoverInner}>
              <HmsIcon name="search" size={18} />
              <input autoFocus placeholder="Search patients, appointments, doctors..." onKeyDown={(event) => {
                if (event.key === "Escape") setSearchOpen(false);
                if (event.key === "Enter") window.location.href = "/hms/patients";
              }} />
              <button onClick={() => setSearchOpen(false)}><HmsIcon name="close" size={16} /></button>
            </div>
            <p>Press Enter to open the patient directory. Search is a local demo shortcut.</p>
          </div>
        )}

        <div className={styles.contentArea}>{children}</div>
        <footer className={styles.footer}><span>Northstar HMS <b>•</b> Local development workspace</span><span>Demo data only · Not for clinical use</span></footer>
      </main>
    </div>
  );
}

function getCurrentLabel(pathname: string) {
  if (pathname === "/hms") return "Overview";
  const last = pathname.split("/").filter(Boolean).pop() ?? "Overview";
  const labels: Record<string, string> = {
    patients: "Patients",
    appointments: "Appointments",
    doctors: "Doctors & staff",
    consultations: "Consultations",
    prescriptions: "Prescriptions",
    laboratory: "Laboratory",
    pharmacy: "Pharmacy",
    billing: "Billing & receipts",
    reports: "Reports & analytics",
    settings: "Settings",
  };
  return labels[last] ?? "Workspace";
}
