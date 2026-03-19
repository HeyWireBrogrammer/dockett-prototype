'use client';

import type { Agent } from '@/data/agents';
import { AgentAvatar } from './AgentAvatar';
import styles from './AgentListItem.module.css';

interface AgentListItemProps {
  agent: Agent;
  isSelected: boolean;
  onClick: () => void;
}

function scoreColor(score: number): string {
  if (score >= 85) return 'var(--accent-green)';
  if (score >= 60) return 'var(--accent-amber)';
  return 'var(--accent-red)';
}

function scoreBg(score: number): string {
  if (score >= 85) return 'var(--accent-green-dim)';
  if (score >= 60) return 'var(--accent-amber-dim)';
  return 'var(--accent-red-dim)';
}

export function AgentListItem({ agent, isSelected, onClick }: AgentListItemProps) {
  return (
    <button
      className={`${styles.item} ${isSelected ? styles.selected : ''}`}
      onClick={onClick}
    >
      <AgentAvatar
        abbreviation={agent.abbreviation}
        color={agent.color}
        status={agent.status}
      />
      <div className={styles.info}>
        <span className={styles.name}>{agent.name}</span>
        <div className={styles.meta}>
          <span className={styles.platform}>{agent.platformLabel}</span>
          <span className={styles.separator}>·</span>
          <span
            className={styles.score}
            style={{ color: scoreColor(agent.complianceScore), background: scoreBg(agent.complianceScore) }}
          >
            {agent.complianceScore}
          </span>
        </div>
      </div>
    </button>
  );
}
