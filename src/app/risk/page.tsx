'use client';

import { TopBar } from '@/components/shell/TopBar';
import { StatCard } from '@/components/compliance/StatCard';
import { agents } from '@/data/agents';
import { AgentAvatar } from '@/components/agents/AgentAvatar';
import styles from './risk.module.css';

export default function RiskPage() {
  const sorted = [...agents].sort((a, b) => a.complianceScore - b.complianceScore);

  return (
    <>
      <TopBar title="Risk Analysis" subtitle="Live assessment" />
      <div className={styles.content}>
        <div className={styles.stats}>
          <StatCard label="Suspended Agents" value="1" color="var(--accent-red)" accentColor="var(--accent-red)" change="Trading Compliance Monitor" changeType="negative" />
          <StatCard label="Warning State" value="2" color="var(--accent-amber)" accentColor="var(--accent-amber)" change="Scope reviews pending" changeType="negative" />
          <StatCard label="Anomalies (24h)" value="3" accentColor="var(--accent-red)" change="2 resolved, 1 active" changeType="neutral" />
          <StatCard label="Avg. Score" value="79" accentColor="var(--accent-blue)" change="Above threshold" changeType="positive" />
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Agents by Risk (Lowest Score First)</h3>
          <div className={styles.agentList}>
            {sorted.map((agent) => (
              <div key={agent.id} className={styles.agentRow}>
                <AgentAvatar abbreviation={agent.abbreviation} color={agent.color} status={agent.status} size={32} />
                <div className={styles.agentInfo}>
                  <span className={styles.agentName}>{agent.name}</span>
                  <span className={styles.agentMeta}>{agent.platformLabel} · {agent.riskAssessmentStatus}</span>
                </div>
                <div className={styles.scoreBar}>
                  <div
                    className={styles.scoreFill}
                    style={{
                      width: `${agent.complianceScore}%`,
                      background: agent.complianceScore >= 85 ? 'var(--accent-green)' : agent.complianceScore >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)',
                    }}
                  />
                </div>
                <span
                  className={styles.scoreValue}
                  style={{
                    color: agent.complianceScore >= 85 ? 'var(--accent-green)' : agent.complianceScore >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)',
                  }}
                >
                  {agent.complianceScore}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
