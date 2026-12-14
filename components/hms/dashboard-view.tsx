import Link from "next/link";
import { HmsIcon } from "@/components/hms/hms-icons";
import styles from "./hms.module.css";

const metrics = [
  { label: "Total patients", value: "2,840", change: "+12.8%", note: "vs. last month", icon: "users" as const, tone: "blue" },
  { label: "Appointments today", value: "42", change: "+8.2%", note: "vs. last week", icon: "calendar" as const, tone: "violet" },
  { label: "Doctors on duty", value: "08", change: "67%", note: "of total doctors", icon: "stethoscope" as const, tone: "green" },
  { label: "Collected today", value: "₹1,28,450", change: "+6.4%", note: "vs. yesterday", icon: "wallet" as const, tone: "amber" },
];

const appointments = [
  { time: "09:00 AM", name: "Aarav Sharma", initials: "AS", kind: "General consultation", doctor: "Dr. Meera Kapoor", status: "Checked in", tone: "green" },
  { time: "09:30 AM", name: "Ananya Verma", initials: "AV", kind: "Follow-up visit", doctor: "Dr. Rohan Mehta", status: "In consultation", tone: "blue" },
  { time: "10:00 AM", name: "Vihaan Gupta", initials: "VG", kind: "Cardiology", doctor: "Dr. Meera Kapoor", status: "Confirmed", tone: "violet" },
  { time: "10:30 AM", name: "Diya Malhotra", initials: "DM", kind: "General consultation", doctor: "Dr. Arjun Rao", status: "Confirmed", tone: "violet" },
];

const activity = [
  { title: "New patient registered", detail: "Ishita Singh · Patient ID NS-2841", time: "8 min ago", icon: "user" as const },
  { title: "Lab report is ready", detail: "CBC · Aarav Sharma", time: "24 min ago", icon: "file" as const },
  { title: "Payment received", detail: "Receipt #REC-1084 · ₹1,500", time: "42 min ago", icon: "wallet" as const },
];

export function DashboardView() {
  return (
    <div className={styles.pageStack}>
      <div className={styles.welcomeRow}>
        <div>
          <div className={styles.eyebrow}>YOUR CLINIC AT A GLANCE</div>
          <h1 className={styles.pageTitle}>Good morning, Admin <span>✦</span></h1>
          <p className={styles.pageSubtitle}>Here&apos;s what&apos;s happening at your clinic today.</p>
        </div>
        <div className={styles.headerButtons}>
          <Link href="/hms/patients" className={styles.buttonSecondary}><HmsIcon name="plus" size={16} /> Register patient</Link>
          <Link href="/hms/appointments" className={styles.buttonPrimary}><HmsIcon name="calendar" size={16} /> Book appointment</Link>
        </div>
      </div>

      <section className={styles.metricGrid}>
        {metrics.map((metric) => (
          <article className={styles.metricCard} key={metric.label}>
            <div className={styles.metricTop}>
              <span>{metric.label}</span>
              <span className={`${styles.metricIcon} ${styles[metric.tone]}`}><HmsIcon name={metric.icon} size={18} /></span>
            </div>
            <div className={styles.metricValue}>{metric.value}</div>
            <div className={styles.metricFoot}><span className={styles.positive}><HmsIcon name="arrow-up" size={12} /> {metric.change}</span><span>{metric.note}</span></div>
          </article>
        ))}
      </section>

      <section className={styles.contentGrid}>
        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div><h2>Appointment overview</h2><p>Weekly appointment activity</p></div>
            <Link href="/hms/appointments" className={styles.textLink}>View calendar <HmsIcon name="chevron" size={14} /></Link>
          </div>
          <div className={styles.chartSummary}>
            <div><strong>186</strong><span>Appointments this week</span></div>
            <div className={styles.chartLegend}><span><i className={styles.legendPrimary} /> Scheduled</span><span><i className={styles.legendMuted} /> Completed</span></div>
          </div>
          <div className={styles.barChart} role="img" aria-label="Illustrative weekly appointment bar chart">
            {[
              ["Mon", 68, 42], ["Tue", 84, 58], ["Wed", 58, 40], ["Thu", 92, 68],
              ["Fri", 76, 52], ["Sat", 48, 34], ["Sun", 25, 16],
            ].map(([day, total, done]) => (
              <div className={styles.barGroup} key={day}>
                <div className={styles.barTrack}>
                  <div className={styles.barTotal} style={{ height: `${total}%` }}>
                    <div className={styles.barDone} style={{ height: `${(Number(done) / Number(total)) * 100}%` }} />
                  </div>
                </div>
                <span>{day}</span>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div><h2>Today&apos;s schedule</h2><p>Your next patient visits</p></div>
            <span className={styles.softTag}>42 total</span>
          </div>
          <div className={styles.scheduleList}>
            {appointments.map((appointment) => (
              <div className={styles.scheduleItem} key={appointment.time}>
                <span className={styles.scheduleTime}>{appointment.time}</span>
                <div className={styles.patientMiniAvatar}>{appointment.initials}</div>
                <div className={styles.scheduleInfo}><strong>{appointment.name}</strong><span>{appointment.kind} · {appointment.doctor}</span></div>
                <span className={`${styles.status} ${styles[`status_${appointment.tone}`]}`}>{appointment.status}</span>
              </div>
            ))}
          </div>
          <Link href="/hms/appointments" className={styles.panelBottomLink}>See all appointments <HmsIcon name="arrow-up" size={14} /></Link>
        </article>
      </section>

      <section className={styles.contentGridLower}>
        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div><h2>Recent activity</h2><p>Latest updates from your workspace</p></div>
            <button className={styles.moreButton} aria-label="More activity options"><HmsIcon name="more" /></button>
          </div>
          <div className={styles.activityList}>
            {activity.map((item) => (
              <div className={styles.activityItem} key={item.title}>
                <div className={styles.activityIcon}><HmsIcon name={item.icon} size={17} /></div>
                <div className={styles.activityCopy}><strong>{item.title}</strong><span>{item.detail}</span></div>
                <time>{item.time}</time>
              </div>
            ))}
          </div>
        </article>
        <article className={`${styles.panel} ${styles.quickPanel}`}>
          <div className={styles.panelHeader}><div><h2>Quick actions</h2><p>Common tasks, one click away</p></div></div>
          <div className={styles.quickActions}>
            <Link href="/hms/patients" className={styles.quickAction}><span className={styles.quickIconBlue}><HmsIcon name="user" /></span><span><strong>Register a patient</strong><small>Create a new patient profile</small></span><HmsIcon name="chevron" size={15} /></Link>
            <Link href="/hms/appointments" className={styles.quickAction}><span className={styles.quickIconPurple}><HmsIcon name="calendar" /></span><span><strong>Book an appointment</strong><small>Find an available time slot</small></span><HmsIcon name="chevron" size={15} /></Link>
            <Link href="/hms/billing" className={styles.quickAction}><span className={styles.quickIconAmber}><HmsIcon name="wallet" /></span><span><strong>Create an invoice</strong><small>Record a patient payment</small></span><HmsIcon name="chevron" size={15} /></Link>
          </div>
        </article>
      </section>
      <div className={styles.demoNotice}><HmsIcon name="activity" size={16} /><span><strong>Local demo workspace</strong> — all figures and activity shown here are illustrative sample data. No patient records are being transmitted or saved to a server.</span></div>
    </div>
  );
}
