'use client';

import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { SearchBox } from '@/components/shared/SearchBox';

const sidebarConfig: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'ACTION QUEUE', subtitle: 'Notifications requiring your attention' },
  '/dashboard': { title: 'OVERVIEW', subtitle: 'System health' },
  '/agents': { title: 'AGENT INVENTORY', subtitle: '8 registered agents' },
  '/compliance': { title: 'FRAMEWORKS', subtitle: '5 regulatory frameworks' },
  '/risk': { title: 'RISK ASSESSMENTS', subtitle: 'Active evaluations' },
};

function SidebarStats() {
  return (
    <div className={styles.stats}>
      <div className={styles.stat}>
        <span className={styles.statValue} style={{ color: 'var(--accent-red)' }}>3</span>
        <span className={styles.statLabel}>Escalations</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statValue} style={{ color: 'var(--accent-amber)' }}>2</span>
        <span className={styles.statLabel}>Reviews</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statValue} style={{ color: 'var(--accent-blue)' }}>2</span>
        <span className={styles.statLabel}>Info</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statValue} style={{ color: 'var(--accent-green)' }}>1</span>
        <span className={styles.statLabel}>Resolved</span>
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  const baseRoute = '/' + (pathname.split('/')[1] || '');
  const config = sidebarConfig[baseRoute] || sidebarConfig['/'];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.title}>{config.title}</span>
        {config.subtitle && (
          <span className={styles.subtitle}>{config.subtitle}</span>
        )}
      </div>

      <div className={styles.search}>
        <SearchBox placeholder="Search..." />
      </div>

      <div className={styles.content}>
        {baseRoute === '/' && <SidebarStats />}
      </div>
    </aside>
  );
}
