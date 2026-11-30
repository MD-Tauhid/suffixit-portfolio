import { stats } from "@/lib/content";
import {
  CalendarDays,
  Code2,
  Building2,
  Layers3,
  CheckCircle2,
  Handshake,
} from "lucide-react";
import styles from "./Stats.module.css";

const milestoneIcons = [
  CalendarDays,
  Code2,
  Building2,
  Layers3,
  CheckCircle2,
  Handshake,
];
const milestoneThemes = [
  {
    accent: "#0072bc",
    tint: "#f7fbff",
    border: "#d0e5fa",
    iconBg: "rgba(0, 114, 188, 0.10)",
    shadow: "rgba(0, 114, 188, 0.22)",
  },
  {
    accent: "#0d9488",
    tint: "#f6fefc",
    border: "#c8f1e8",
    iconBg: "rgba(13, 148, 136, 0.10)",
    shadow: "rgba(13, 148, 136, 0.20)",
  },
  {
    accent: "#6366f1",
    tint: "#f8f8ff",
    border: "#dbdcfa",
    iconBg: "rgba(99, 102, 241, 0.10)",
    shadow: "rgba(99, 102, 241, 0.20)",
  },
  {
    accent: "#0284c7",
    tint: "#f5fbff",
    border: "#c6e7fa",
    iconBg: "rgba(2, 132, 199, 0.10)",
    shadow: "rgba(2, 132, 199, 0.22)",
  },
  {
    accent: "#059669",
    tint: "#f5fdf9",
    border: "#c6f0dd",
    iconBg: "rgba(5, 150, 105, 0.10)",
    shadow: "rgba(5, 150, 105, 0.20)",
  },
  {
    accent: "#2563eb",
    tint: "#f6f9ff",
    border: "#cdddfe",
    iconBg: "rgba(37, 99, 235, 0.10)",
    shadow: "rgba(37, 99, 235, 0.22)",
  },
];

/** Numbers start at 0 and count up when scrolled into view (see PageEffects). */
export default function Stats() {
  return (
    <section id="stats" className={styles.section} aria-labelledby="milestones-title">
      <div className={`w ${styles.layout}`}>
        <div className={`${styles.intro} section-heading rv`}>
          <p className="ey">Our milestones</p>
          <h2 id="milestones-title" className={styles.heading}>
            Milestones we’ve achieved <span>over the years.</span>
          </h2>
          <p className={styles.description}>
            Since 2017, we’ve brought together people, products and practical
            technology to help businesses grow. Here’s our journey in numbers.
          </p>
        </div>
        <div className={`${styles.metrics} rv-stagger`}>
          {stats.map((stat, index) => {
            const MilestoneIcon = milestoneIcons[index];
            const theme = milestoneThemes[index % milestoneThemes.length];
            return (
              <div
                key={stat.label}
                className={`${styles.card} rv-up stagger-${index + 1}`}
                style={
                  {
                    "--card-accent": theme.accent,
                    "--card-tint": theme.tint,
                    "--card-border": theme.border,
                    "--icon-bg": theme.iconBg,
                    "--card-shadow": theme.shadow,
                  } as React.CSSProperties
                }
              >
                <div className={styles.iconWrap} aria-hidden="true">
                  <MilestoneIcon className={styles.icon} size={21} strokeWidth={1.9} />
                </div>
                <b className={styles.value} data-c={stat.value} data-n={stat.suffix}>
                  {stat.value}{stat.suffix}
                </b>
                <span className={styles.label}>{stat.label}</span>
                <span className={styles.detail}>{stat.detail}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
