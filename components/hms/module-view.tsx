import Link from "next/link";
import { HmsIcon, type HmsIconName } from "@/components/hms/hms-icons";
import styles from "./hms.module.css";

type Stat = { value: string; label: string; note: string };

export function ModuleView({
  title,
  eyebrow,
  description,
  icon,
  stats,
  features,
}: {
  title: string;
  eyebrow: string;
  description: string;
  icon: HmsIconName;
  stats: Stat[];
  features: string[];
}) {
  return (
    <div className={styles.pageStack}>
      <div className={styles.pageHeadingRow}>
        <div>
          <div className={styles.eyebrow}>{eyebrow.toUpperCase()}</div>
          <h1 className={styles.pageTitle}>{title}</h1>
          <p className={styles.pageSubtitle}>{description}</p>
        </div>
        <span className={styles.moduleIcon}><HmsIcon name={icon} size={24} /></span>
      </div>
      <div className={styles.moduleBanner}>
        <div className={styles.moduleBannerIcon}><HmsIcon name="sparkles" size={19} /></div>
        <div><strong>Module workspace scaffolded</strong><p>This area is part of the local-first HMS build. Its screens and workflows will be implemented in upcoming milestones.</p></div>
        <span className={styles.previewBadge}>Preview</span>
      </div>
      <section className={styles.metricGrid}>
        {stats.map((stat) => (
          <article className={styles.metricCard} key={stat.label}>
            <div className={styles.metricTop}><span>{stat.label}</span><span className={styles.metricIcon}><HmsIcon name={icon} size={18} /></span></div>
            <div className={styles.metricValue}>{stat.value}</div>
            <div className={styles.metricFoot}><span>{stat.note}</span></div>
          </article>
        ))}
      </section>
      <section className={styles.panel}>
        <div className={styles.panelHeader}><div><h2>Planned capabilities</h2><p>Functional scope for this module</p></div><span className={styles.softTag}>Build roadmap</span></div>
        <div className={styles.featureGrid}>
          {features.map((feature, index) => (
            <div className={styles.featureItem} key={feature}>
              <span className={styles.featureNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span>{feature}</span>
              <HmsIcon name="check" size={16} />
            </div>
          ))}
        </div>
      </section>
      <section className={styles.moduleFooterCard}>
        <div><strong>Continue exploring the HMS workspace</strong><p>Navigate between modules while we build out their complete workflows.</p></div>
        <Link href="/hms" className={styles.buttonPrimary}>Back to overview <HmsIcon name="chevron" size={15} /></Link>
      </section>
    </div>
  );
}
