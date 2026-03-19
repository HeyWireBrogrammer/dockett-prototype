import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  color?: string;
  accentColor?: string;
}

export function StatCard({ label, value, change, changeType = 'neutral', color, accentColor }: StatCardProps) {
  return (
    <div className={styles.card} style={accentColor ? { '--accent-top': accentColor } as React.CSSProperties : undefined}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value} style={color ? { color } : undefined}>{value}</span>
      {change && (
        <span className={`${styles.change} ${styles[changeType]}`}>
          {changeType === 'positive' && '↑ '}
          {changeType === 'negative' && '↓ '}
          {change}
        </span>
      )}
    </div>
  );
}
