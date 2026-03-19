'use client';

import type { NotificationAction } from '@/data/notifications';
import styles from './NotificationActions.module.css';

interface NotificationActionsProps {
  actions: NotificationAction[];
  loading: boolean;
  onAction: (action: NotificationAction) => void;
}

export function NotificationActions({ actions, loading, onAction }: NotificationActionsProps) {
  return (
    <div className={styles.actions}>
      {actions.map((action) => (
        <button
          key={action.label}
          className={`${styles.button} ${styles[action.variant]}`}
          onClick={() => onAction(action)}
          disabled={loading}
        >
          {loading ? (
            <span className={styles.spinner} />
          ) : (
            action.label
          )}
        </button>
      ))}
    </div>
  );
}
