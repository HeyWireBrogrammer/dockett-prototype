'use client';

import { getDelegationChain } from '@/data/delegationChains';
import type { DelegationNode } from '@/data/delegationChains';
import { formatRelativeTime } from '@/lib/formatters';
import styles from './DelegationChain.module.css';

interface DelegationChainProps {
  chainId: string;
}

const typeColors: Record<string, string> = {
  human: 'var(--accent-purple)',
  agent: 'var(--accent-blue)',
  'sub-agent': 'var(--accent-green)',
};

const typeLabels: Record<string, string> = {
  human: 'HUMAN APPROVER',
  agent: 'AGENT',
  'sub-agent': 'SUB-AGENT',
};

function NodeIcon({ type }: { type: DelegationNode['type'] }) {
  const color = typeColors[type];
  if (type === 'human') {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="7" r="3" />
        <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="12" height="12" rx="3" />
      <circle cx="8" cy="10" r="1" fill={color} />
      <circle cx="12" cy="10" r="1" fill={color} />
    </svg>
  );
}

export function DelegationChain({ chainId }: DelegationChainProps) {
  const chain = getDelegationChain(chainId);

  if (!chain) {
    return (
      <div className={styles.empty}>
        <span>No delegation chain data available for this agent.</span>
      </div>
    );
  }

  return (
    <div className={styles.chain}>
      {chain.nodes.map((node, i) => (
        <div key={node.id} className={styles.node}>
          <div className={styles.nodeConnector}>
            <div
              className={styles.nodeIcon}
              style={{ borderColor: `${typeColors[node.type]}33`, background: `color-mix(in srgb, ${typeColors[node.type]} 8%, transparent)` }}
            >
              <NodeIcon type={node.type} />
            </div>
            {i < chain.nodes.length - 1 && (
              <div className={styles.arrow}>
                <div className={styles.arrowLine} />
                <svg width="10" height="10" viewBox="0 0 10 10" fill="var(--text-tertiary)">
                  <path d="M5 0L10 5L5 10L5 6L0 6L0 4L5 4Z" opacity="0.4" />
                </svg>
              </div>
            )}
          </div>

          <div className={styles.nodeContent}>
            <div className={styles.nodeHeader}>
              <span className={styles.nodeLabel}>{node.label}</span>
              <span className={styles.nodeType} style={{ color: typeColors[node.type] }}>
                {typeLabels[node.type]}
              </span>
            </div>
            <span className={styles.nodeRole}>{node.role}</span>

            <div className={styles.nodeDetails}>
              <div className={styles.nodeDetail}>
                <span className={styles.detailLabel}>Scope Granted</span>
                <div className={styles.scopeTags}>
                  {node.scopeGranted.map((scope) => (
                    <span key={scope} className={styles.scopeTag}>{scope}</span>
                  ))}
                </div>
              </div>
              <div className={styles.nodeDetail}>
                <span className={styles.detailLabel}>Signature</span>
                <span className={styles.signatureHash}>{node.signatureHash}</span>
              </div>
              <div className={styles.nodeDetail}>
                <span className={styles.detailLabel}>Delegated</span>
                <span className={styles.timestamp}>{formatRelativeTime(node.timestamp)}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
