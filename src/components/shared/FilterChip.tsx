'use client';

import styles from './FilterChip.module.css';

interface FilterChipProps {
  label: string;
  active: boolean;
  color?: string;
  onClick: () => void;
}

export function FilterChip({ label, active, color, onClick }: FilterChipProps) {
  return (
    <button
      className={`${styles.chip} ${active ? styles.active : ''}`}
      onClick={onClick}
      style={active && color ? { color, borderColor: `${color}44`, background: `color-mix(in srgb, ${color} 10%, transparent)` } : undefined}
    >
      {color && <span className={styles.dot} style={{ background: color }} />}
      {label}
    </button>
  );
}
