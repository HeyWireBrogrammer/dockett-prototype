'use client';

import { useEffect, useState } from 'react';
import styles from './Toast.module.css';

interface ToastProps {
  message: string;
  hash?: string;
  onDismiss: () => void;
  duration?: number;
}

export function Toast({ message, hash, onDismiss, duration = 5000 }: ToastProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onDismiss, 200);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  function handleCopyHash() {
    if (hash) {
      navigator.clipboard.writeText(hash);
    }
  }

  return (
    <div className={`${styles.toast} ${exiting ? styles.exiting : ''}`}>
      <div className={styles.icon}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="var(--accent-green)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2 4 5v4.5c0 4 2.5 7 6 8.5 3.5-1.5 6-4.5 6-8.5V5l-6-3Z" />
          <path d="m7.5 10 2 2 3.5-3.5" />
        </svg>
      </div>
      <div className={styles.content}>
        <span className={styles.message}>{message}</span>
        {hash && (
          <button className={styles.hash} onClick={handleCopyHash} title="Copy full hash">
            {hash.slice(0, 14)}...
          </button>
        )}
      </div>
      <button className={styles.close} onClick={() => { setExiting(true); setTimeout(onDismiss, 200); }}>
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 5 10 10M15 5 5 15" />
        </svg>
      </button>
    </div>
  );
}
