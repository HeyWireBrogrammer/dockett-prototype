import styles from './Badge.module.css';

type BadgeVariant = 'escalation' | 'review' | 'info' | 'deadline' | 'config_drift' | 'resolved' | 'critical' | 'high' | 'medium' | 'low';

const variantLabels: Record<string, string> = {
  escalation: 'ESCALATION',
  review: 'REVIEW',
  info: 'INFO',
  deadline: 'DEADLINE',
  config_drift: 'CONFIG DRIFT',
  resolved: 'RESOLVED',
  critical: 'CRITICAL',
  high: 'HIGH',
  medium: 'MEDIUM',
  low: 'LOW',
};

interface BadgeProps {
  variant: BadgeVariant;
  label?: string;
}

export function Badge({ variant, label }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant] || ''}`}>
      {label || variantLabels[variant] || variant.toUpperCase()}
    </span>
  );
}
