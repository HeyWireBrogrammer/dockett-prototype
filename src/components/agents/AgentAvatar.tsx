import styles from './AgentAvatar.module.css';

type AvatarColor = 'blue' | 'green' | 'amber' | 'red' | 'purple';
type AvatarStatus = 'active' | 'warning' | 'suspended';

interface AgentAvatarProps {
  abbreviation: string;
  color: AvatarColor;
  status: AvatarStatus;
  size?: number;
}

const colorMap: Record<AvatarColor, string> = {
  blue: 'var(--accent-blue)',
  green: 'var(--accent-green)',
  amber: 'var(--accent-amber)',
  red: 'var(--accent-red)',
  purple: 'var(--accent-purple)',
};

const dimMap: Record<AvatarColor, string> = {
  blue: 'var(--accent-blue-dim)',
  green: 'var(--accent-green-dim)',
  amber: 'var(--accent-amber-dim)',
  red: 'var(--accent-red-dim)',
  purple: 'var(--accent-purple-dim)',
};

const statusColors: Record<AvatarStatus, string> = {
  active: 'var(--accent-green)',
  warning: 'var(--accent-amber)',
  suspended: 'var(--accent-red)',
};

export function AgentAvatar({ abbreviation, color, status, size = 36 }: AgentAvatarProps) {
  return (
    <div
      className={styles.avatar}
      style={{
        width: size,
        height: size,
        background: dimMap[color],
        color: colorMap[color],
        fontSize: size * 0.33,
      }}
    >
      {abbreviation}
      <span
        className={styles.statusDot}
        style={{ background: statusColors[status] }}
      />
    </div>
  );
}
