'use client';

import { Badge } from '@/components/shared/Badge';
import { formatTimestamp } from '@/lib/formatters';
import type { Notification } from '@/data/notifications';
import styles from './NotificationItem.module.css';

interface NotificationItemProps {
  notification: Notification;
  isSelected: boolean;
  onClick: () => void;
}

export function NotificationItem({ notification, isSelected, onClick }: NotificationItemProps) {
  const { type, severity, title, agentName, platform, timestamp, read, resolved } = notification;

  return (
    <button
      className={`${styles.item} ${isSelected ? styles.selected : ''} ${!read ? styles.unread : ''} ${resolved ? styles.resolved : ''}`}
      onClick={onClick}
    >
      <div className={styles.header}>
        <Badge variant={type} />
        {severity === 'critical' && !resolved && <Badge variant="critical" />}
      </div>
      <p className={styles.title}>{title}</p>
      <div className={styles.meta}>
        {agentName && <span className={styles.agent}>{agentName}</span>}
        {platform && (
          <>
            <span className={styles.separator}>·</span>
            <span className={styles.platform}>{platform}</span>
          </>
        )}
        <span className={styles.separator}>·</span>
        <span className={styles.time}>{formatTimestamp(timestamp)}</span>
      </div>
    </button>
  );
}
