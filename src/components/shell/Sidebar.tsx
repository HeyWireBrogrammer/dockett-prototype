'use client';

import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { SearchBox } from '@/components/shared/SearchBox';

const sidebarConfig: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'ACTION QUEUE', subtitle: '4 items need attention' },
  '/dashboard': { title: 'OVERVIEW', subtitle: 'System health' },
  '/agents': { title: 'AGENT INVENTORY', subtitle: '8 registered agents' },
  '/compliance': { title: 'FRAMEWORKS', subtitle: '5 regulatory frameworks' },
  '/risk': { title: 'RISK ASSESSMENTS', subtitle: 'Active evaluations' },
};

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
        {/* Content will be populated per-route in later phases */}
      </div>
    </aside>
  );
}
