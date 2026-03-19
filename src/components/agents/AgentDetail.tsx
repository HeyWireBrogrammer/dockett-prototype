'use client';

import { useState } from 'react';
import type { Agent } from '@/data/agents';
import { AgentAvatar } from './AgentAvatar';
import { DelegationChain } from './DelegationChain';
import { heatmapData, getScoreColor, getScoreBg } from '@/data/frameworks';
import { truncateHash } from '@/lib/mockHashes';
import { formatTimestamp } from '@/lib/formatters';
import styles from './AgentDetail.module.css';

interface AgentDetailProps {
  agent: Agent;
}

const tabs = ['Overview', 'Identity', 'Configuration'] as const;
type Tab = (typeof tabs)[number];

const statusLabels: Record<string, { label: string; color: string }> = {
  active: { label: 'Active', color: 'var(--accent-green)' },
  warning: { label: 'Warning', color: 'var(--accent-amber)' },
  suspended: { label: 'Suspended', color: 'var(--accent-red)' },
};

export function AgentDetail({ agent }: AgentDetailProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Overview');
  const statusInfo = statusLabels[agent.status];

  const agentScores = heatmapData.filter((s) => s.agentId === agent.id);
  const dai = `0x${agent.id.replace('agent-', '').padStart(4, '0')}...${agent.abbreviation.toLowerCase()}f4`;

  return (
    <div className={styles.detail}>
      {/* Header */}
      <div className={styles.header}>
        <AgentAvatar abbreviation={agent.abbreviation} color={agent.color} status={agent.status} size={48} />
        <div className={styles.headerInfo}>
          <h2 className={styles.name}>{agent.name}</h2>
          <div className={styles.headerMeta}>
            <span className={styles.platform}>{agent.platformLabel}</span>
            <span className={styles.separator}>·</span>
            <span className={styles.dai} title="DockeTT Agent Identity">{dai}</span>
            <span className={styles.separator}>·</span>
            <span className={styles.status} style={{ color: statusInfo.color }}>{statusInfo.label}</span>
          </div>
        </div>
        <div className={styles.scoreBox}>
          <span className={styles.scoreValue} style={{ color: getScoreColor(agent.complianceScore) }}>
            {agent.complianceScore}
          </span>
          <span className={styles.scoreLabel}>Compliance</span>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className={styles.tabContent}>
        {activeTab === 'Overview' && (
          <div className={styles.overview}>
            <p className={styles.description}>{agent.description}</p>

            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Owner</span>
                <span className={styles.infoValue}>{agent.owner}</span>
              </div>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Organization</span>
                <span className={styles.infoValue}>{agent.orgId}</span>
              </div>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Risk Assessment</span>
                <span className={styles.infoValue}>{agent.riskAssessmentStatus}</span>
              </div>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Last Activity</span>
                <span className={styles.infoValue}>{formatTimestamp(agent.lastEvent)}</span>
              </div>
            </div>

            {/* Compliance Scores */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Compliance Scores</h3>
              <div className={styles.scoresList}>
                {agentScores.map((s) => (
                  <div key={s.framework} className={styles.scoreRow}>
                    <span className={styles.scoreFramework}>{s.framework}</span>
                    <div className={styles.scoreBar}>
                      <div
                        className={styles.scoreBarFill}
                        style={{
                          width: `${s.score}%`,
                          background: getScoreColor(s.score),
                        }}
                      />
                    </div>
                    <span
                      className={styles.scoreNum}
                      style={{ color: getScoreColor(s.score) }}
                    >
                      {s.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Authorized Scope */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Authorized Scope</h3>
              <div className={styles.scopeTags}>
                {agent.scope.map((s) => (
                  <span key={s} className={styles.scopeTag}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Identity' && (
          <div className={styles.identity}>
            <div className={styles.identityHeader}>
              <div className={styles.identityField}>
                <span className={styles.infoLabel}>DockeTT Agent Identity (DAI)</span>
                <span className={styles.daiValue}>{dai}</span>
              </div>
              <div className={styles.identityField}>
                <span className={styles.infoLabel}>Platform</span>
                <span className={styles.infoValue}>{agent.platformLabel} — {agent.orgId}</span>
              </div>
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Delegation Chain</h3>
              <DelegationChain chainId={agent.delegationChainId} />
            </div>
          </div>
        )}

        {activeTab === 'Configuration' && (
          <div className={styles.config}>
            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Config Version</span>
                <span className={styles.infoValueMono}>{agent.configVersion}</span>
              </div>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Platform</span>
                <span className={styles.infoValue}>{agent.platformLabel}</span>
              </div>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Organization ID</span>
                <span className={styles.infoValueMono}>{agent.orgId}</span>
              </div>
              <div className={styles.infoCard}>
                <span className={styles.infoLabel}>Status</span>
                <span className={styles.infoValue} style={{ color: statusInfo.color }}>{statusInfo.label}</span>
              </div>
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Version History</h3>
              <div className={styles.versionList}>
                <div className={styles.versionItem}>
                  <span className={styles.versionTag}>{agent.configVersion}</span>
                  <span className={styles.versionDate}>Current</span>
                  <span className={styles.versionNote}>Active configuration</span>
                </div>
                <div className={styles.versionItem}>
                  <span className={styles.versionTag}>{agent.configVersion.replace(/\d+$/, (n) => String(Number(n) - 1))}</span>
                  <span className={styles.versionDate}>7 days ago</span>
                  <span className={styles.versionNote}>Updated tool bindings</span>
                </div>
                <div className={styles.versionItem}>
                  <span className={styles.versionTag}>{agent.configVersion.replace(/\.\d+\.\d+$/, '.0.0')}</span>
                  <span className={styles.versionDate}>30 days ago</span>
                  <span className={styles.versionNote}>Major version release</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
