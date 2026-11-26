import { stats } from "@/lib/content";
import { CalendarDays, UsersRound, Layers3, Building2 } from "lucide-react";
import styles from "./Stats.module.css";

const milestoneIcons = [CalendarDays, UsersRound, Layers3, Building2];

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
            return (
              <div key={stat.label} className={`${styles.card} rv-up stagger-${index + 1}`}>
                <MilestoneIcon className={styles.icon} size={24} strokeWidth={1.7} aria-hidden="true" />
                <b className={styles.value} data-c={stat.value} data-n={stat.suffix}>
                  {stat.value}{stat.suffix}
                </b>
                <span className={styles.label}>{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
