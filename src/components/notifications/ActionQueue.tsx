'use client';

import { useState, useCallback } from 'react';
import { notifications as initialNotifications, getPendingNotifications, getResolvedNotifications } from '@/data/notifications';
import type { Notification, NotificationAction } from '@/data/notifications';
import { generateHash, truncateHash } from '@/lib/mockHashes';
import { formatTimestamp } from '@/lib/formatters';
import { NotificationItem } from './NotificationItem';
import { NotificationActions } from './NotificationActions';
import { Badge } from '@/components/shared/Badge';
import { Toast } from '@/components/shared/Toast';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import styles from './ActionQueue.module.css';

export function ActionQueue() {
  const [notifs, setNotifs] = useState<Notification[]>(initialNotifications);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; hash: string } | null>(null);
  const [confirm, setConfirm] = useState<{ action: NotificationAction; notifId: string } | null>(null);
  const [filter, setFilter] = useState<'pending' | 'resolved'>('pending');

  const pending = getPendingNotifications(notifs);
  const resolved = getResolvedNotifications(notifs);
  const displayed = filter === 'pending' ? pending : resolved;
  const selected = notifs.find((n) => n.id === selectedId) || null;

  // Auto-select first pending if nothing selected
  if (!selected && pending.length > 0 && !selectedId) {
    // Use the first pending notification
  }
  const activeNotif = selected || (pending.length > 0 ? pending[0] : null);

  const resolveNotification = useCallback((notifId: string, actionLabel: string) => {
    const hash = generateHash(`${notifId}-${actionLabel}-${Date.now()}`);

    setNotifs((prev) =>
      prev.map((n) =>
        n.id === notifId
          ? {
              ...n,
              resolved: true,
              read: true,
              resolvedAt: new Date().toISOString(),
              resolvedAction: actionLabel,
              attestationHash: hash,
            }
          : n
      )
    );

    setToast({
      message: `Decision recorded: ${actionLabel}`,
      hash,
    });

    // Move selection to next pending
    const nextPending = getPendingNotifications(
      notifs.filter((n) => n.id !== notifId && !n.resolved)
    );
    setSelectedId(nextPending.length > 0 ? nextPending[0].id : null);
  }, [notifs]);

  function handleAction(action: NotificationAction) {
    if (!activeNotif) return;

    if (action.confirmRequired) {
      setConfirm({ action, notifId: activeNotif.id });
      return;
    }

    executeAction(activeNotif.id, action.label);
  }

  function executeAction(notifId: string, actionLabel: string) {
    setLoading(true);
    // Simulate brief processing delay
    setTimeout(() => {
      setLoading(false);
      resolveNotification(notifId, actionLabel);
    }, 400);
  }

  function handleConfirm() {
    if (!confirm) return;
    setConfirm(null);
    executeAction(confirm.notifId, confirm.action.label);
  }

  return (
    <div className={styles.queue}>
      {/* Left: notification list */}
      <div className={styles.list}>
        <div className={styles.listHeader}>
          <button
            className={`${styles.tab} ${filter === 'pending' ? styles.activeTab : ''}`}
            onClick={() => setFilter('pending')}
          >
            Action Required
            {pending.length > 0 && <span className={styles.count}>{pending.length}</span>}
          </button>
          <button
            className={`${styles.tab} ${filter === 'resolved' ? styles.activeTab : ''}`}
            onClick={() => setFilter('resolved')}
          >
            Resolved
          </button>
        </div>
        <div className={styles.listItems}>
          {displayed.map((notif) => (
            <NotificationItem
              key={notif.id}
              notification={notif}
              isSelected={activeNotif?.id === notif.id}
              onClick={() => setSelectedId(notif.id)}
            />
          ))}
          {displayed.length === 0 && (
            <div className={styles.empty}>
              {filter === 'pending' ? (
                <>
                  <svg width="32" height="32" viewBox="0 0 20 20" fill="none" stroke="var(--accent-green)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="10" cy="10" r="7" />
                    <path d="m7.5 10 2 2 3.5-3.5" />
                  </svg>
                  <span>All clear. No pending actions.</span>
                </>
              ) : (
                <span>No resolved notifications yet.</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: detail panel */}
      <div className={styles.detail}>
        {activeNotif ? (
          <div className={styles.detailContent}>
            <div className={styles.detailHeader}>
              <div className={styles.detailBadges}>
                <Badge variant={activeNotif.type} />
                <Badge variant={activeNotif.severity} />
              </div>
              <span className={styles.detailTime}>{formatTimestamp(activeNotif.timestamp)}</span>
            </div>

            <h2 className={styles.detailTitle}>{activeNotif.title}</h2>

            {activeNotif.agentName && (
              <div className={styles.detailAgent}>
                <span className={styles.detailAgentLabel}>Agent</span>
                <span className={styles.detailAgentName}>{activeNotif.agentName}</span>
                {activeNotif.platform && (
                  <span className={styles.detailAgentPlatform}>{activeNotif.platform}</span>
                )}
              </div>
            )}

            <div className={styles.detailBody}>
              {activeNotif.body.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {activeNotif.recommendation && (
              <div className={styles.recommendation}>
                <div className={styles.recommendationLabel}>
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="var(--accent-purple)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="10" cy="10" r="7" />
                    <path d="M10 7v3" />
                    <circle cx="10" cy="13" r="0.5" fill="currentColor" />
                  </svg>
                  System Recommendation
                </div>
                <p>{activeNotif.recommendation}</p>
              </div>
            )}

            {activeNotif.resolved ? (
              <div className={styles.resolvedBanner}>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="var(--accent-green)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="10" r="7" />
                  <path d="m7.5 10 2 2 3.5-3.5" />
                </svg>
                <div>
                  <span className={styles.resolvedLabel}>
                    Resolved: {activeNotif.resolvedAction}
                  </span>
                  {activeNotif.attestationHash && (
                    <span className={styles.resolvedHash}>
                      Attestation: {truncateHash(activeNotif.attestationHash, 10)}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <NotificationActions
                actions={activeNotif.actions}
                loading={loading}
                onAction={handleAction}
              />
            )}
          </div>
        ) : (
          <div className={styles.emptyDetail}>
            <svg width="40" height="40" viewBox="0 0 20 20" fill="none" stroke="var(--accent-green)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
              <circle cx="10" cy="10" r="7" />
              <path d="m7.5 10 2 2 3.5-3.5" />
            </svg>
            <span>All actions resolved</span>
            <span className={styles.emptySubtext}>The system is operating normally. Check back later.</span>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          hash={toast.hash}
          onDismiss={() => setToast(null)}
        />
      )}

      {/* Confirm Dialog */}
      {confirm && (
        <ConfirmDialog
          message={confirm.action.confirmMessage || 'Are you sure you want to proceed?'}
          onConfirm={handleConfirm}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
