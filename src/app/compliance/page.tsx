'use client';

import { TopBar } from '@/components/shell/TopBar';
import { ComplianceHeatmap } from '@/components/compliance/ComplianceHeatmap';
import { StatCard } from '@/components/compliance/StatCard';
import { frameworks } from '@/data/frameworks';
import styles from './compliance.module.css';

export default function CompliancePage() {
  return (
    <>
      <TopBar title="Compliance Posture" subtitle="5 frameworks" />
      <div className={styles.content}>
        <div className={styles.stats}>
          <StatCard label="Overall Score" value="84" color="var(--accent-blue)" accentColor="var(--accent-blue)" change="+2 this week" changeType="positive" />
          <StatCard label="Agents Covered" value="8" accentColor="var(--accent-green)" change="All registered" changeType="positive" />
          <StatCard label="Frameworks" value="5" accentColor="var(--accent-purple)" change="2 with deadlines" changeType="neutral" />
          <StatCard label="Evidence Items" value="284,391" accentColor="var(--accent-amber)" change="24h: 1,247" changeType="positive" />
        </div>

        <ComplianceHeatmap />

        <div className={styles.frameworkList}>
          <h3 className={styles.sectionTitle}>Framework Deadlines</h3>
          {frameworks.filter((f) => f.deadline).map((fw) => (
            <div key={fw.id} className={styles.frameworkItem}>
              <div className={styles.frameworkInfo}>
                <span className={styles.frameworkName}>{fw.name}</span>
                <span className={styles.frameworkAgents}>{fw.agentsCovered} agents</span>
              </div>
              <div className={styles.frameworkRight}>
                <div className={styles.frameworkScoreBar}>
                  <div
                    className={styles.frameworkScoreFill}
                    style={{ width: `${fw.overallScore}%`, background: fw.overallScore >= 80 ? 'var(--accent-green)' : fw.overallScore >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)' }}
                  />
                </div>
                <span className={styles.frameworkScore}>{fw.overallScore}%</span>
                {fw.daysToDeadline && (
                  <span className={styles.frameworkDeadline}>
                    {fw.daysToDeadline}d
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
