'use client';

import { TopBar } from '@/components/shell/TopBar';
import { StatCard } from '@/components/compliance/StatCard';
import { EventTimeline } from '@/components/events/EventTimeline';
import { ComplianceHeatmap } from '@/components/compliance/ComplianceHeatmap';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  return (
    <>
      <TopBar title="Overview" subtitle="Real-time" />
      <div className={styles.content}>
        {/* Stats Row */}
        <div className={styles.stats}>
          <StatCard
            label="Compliance Score"
            value="84"
            color="var(--accent-blue)"
            accentColor="var(--accent-blue)"
            change="+2 this week"
            changeType="positive"
          />
          <StatCard
            label="Events Attested (24h)"
            value="1,247"
            accentColor="var(--accent-green)"
            change="99.8% verified"
            changeType="positive"
          />
          <StatCard
            label="Pending Reviews"
            value="7"
            color="var(--accent-amber)"
            accentColor="var(--accent-amber)"
            change="3 critical"
            changeType="negative"
          />
          <StatCard
            label="Active Agents"
            value="8"
            accentColor="var(--accent-purple)"
            change="1 suspended"
            changeType="negative"
          />
        </div>

        {/* Main Grid: Event Stream + Heatmap */}
        <div className={styles.grid}>
          <div className={styles.eventsPanel}>
            <EventTimeline compact maxEvents={20} />
          </div>
          <div className={styles.heatmapPanel}>
            <ComplianceHeatmap />
          </div>
        </div>
      </div>
    </>
  );
}
