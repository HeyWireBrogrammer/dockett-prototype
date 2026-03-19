'use client';

import styles from './MerkleProofBadge.module.css';

interface MerkleProofBadgeProps {
  hash: string;
  verified: boolean;
  onClick: () => void;
}

export function MerkleProofBadge({ hash, verified, onClick }: MerkleProofBadgeProps) {
  if (!verified) return null;

  return (
    <button className={styles.badge} onClick={onClick} title={hash}>
      <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2 4 5v4.5c0 4 2.5 7 6 8.5 3.5-1.5 6-4.5 6-8.5V5l-6-3Z" />
        <path d="m7.5 10 2 2 3.5-3.5" />
      </svg>
      <span>SCT verified</span>
    </button>
  );
}
