'use client';

import type { DockeTTEvent } from '@/data/events';
import { MerkleProofBadge } from './MerkleProofBadge';
import styles from './EventRow.module.css';

const categoryColors: Record<string, string> = {
  runtime: 'var(--accent-green)',
  configuration: 'var(--accent-blue)',
  pending: 'var(--accent-amber)',
  anomaly: 'var(--accent-red)',
  oversight: 'var(--accent-purple)',
};

const categoryLabels: Record<string, string> = {
  runtime: 'ATTESTED',
  configuration: 'CONFIG',
  pending: 'REVIEW',
  anomaly: 'ANOMALY',
  oversight: 'OVERSIGHT',
};

interface EventRowProps {
  event: DockeTTEvent;
  isNew?: boolean;
  isLast?: boolean;
  onProofClick: (eventId: string, sctHash: string) => void;
}

export function EventRow({ event, isNew, isLast, onProofClick }: EventRowProps) {
  const dotColor = categoryColors[event.category] || 'var(--accent-green)';
  const label = categoryLabels[event.category] || 'ATTESTED';
  const isAnomaly = event.category === 'anomaly';

  const time = new Date(event.timestamp);
  const timeStr = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <div className={`${styles.row} ${isNew ? styles.newRow : ''}`}>
      {/* Timestamp */}
      <span className={styles.timestamp}>{timeStr}</span>

      {/* Dot + connecting line */}
      <div className={styles.dotColumn}>
        <span
          className={`${styles.dot} ${isAnomaly ? styles.anomalyDot : ''}`}
          style={{ background: dotColor, boxShadow: `0 0 6px ${dotColor}44` }}
        />
        {!isLast && <span className={styles.line} />}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{event.agentName}</span>
          <span className={styles.tool}>{event.toolName}</span>
        </div>
        <p className={styles.description}>{event.description}</p>
        {event.sctVerified && (
          <MerkleProofBadge
            hash={event.sctHash}
            verified={event.sctVerified}
            onClick={() => onProofClick(event.id, event.sctHash)}
          />
        )}
      </div>

      {/* Status badge */}
      <span
        className={styles.badge}
        style={{
          color: dotColor,
          background: `color-mix(in srgb, ${dotColor} 10%, transparent)`,
        }}
      >
        {label}
      </span>
    </div>
  );
}
