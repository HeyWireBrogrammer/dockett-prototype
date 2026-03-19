'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './RailNav.module.css';

const navItems = [
  { href: '/', icon: 'notifications', label: 'Action Queue' },
  { href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { href: '/agents', icon: 'agents', label: 'Agents' },
  { href: '/compliance', icon: 'compliance', label: 'Compliance' },
  { href: '/risk', icon: 'risk', label: 'Risk' },
];

function NavIcon({ name }: { name: string }) {
  const props = {
    width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.5,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'notifications':
      return (
        <svg {...props}>
          <path d="M10 2.5a4.5 4.5 0 0 0-4.5 4.5c0 3-1.5 4.5-2 5h13c-.5-.5-2-2-2-5A4.5 4.5 0 0 0 10 2.5Z" />
          <path d="M8.5 15a1.5 1.5 0 0 0 3 0" />
        </svg>
      );
    case 'dashboard':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="6" height="6" rx="1.5" />
          <rect x="11" y="3" width="6" height="6" rx="1.5" />
          <rect x="3" y="11" width="6" height="6" rx="1.5" />
          <rect x="11" y="11" width="6" height="6" rx="1.5" />
        </svg>
      );
    case 'agents':
      return (
        <svg {...props}>
          <circle cx="10" cy="7" r="3" />
          <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        </svg>
      );
    case 'compliance':
      return (
        <svg {...props}>
          <path d="M10 2 4 5v4.5c0 4 2.5 7 6 8.5 3.5-1.5 6-4.5 6-8.5V5l-6-3Z" />
          <path d="m7.5 10 2 2 3.5-3.5" />
        </svg>
      );
    case 'risk':
      return (
        <svg {...props}>
          <path d="M9.13 3.5a1 1 0 0 1 1.74 0l6.36 11A1 1 0 0 1 16.36 16H3.64a1 1 0 0 1-.87-1.5l6.36-11Z" />
          <path d="M10 8v3" />
          <circle cx="10" cy="13.5" r="0.5" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}

export function RailNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.rail}>
      <div className={styles.logo}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="2" y="2" width="24" height="24" rx="6" stroke="var(--accent-blue)" strokeWidth="1.5" />
          <path d="M8 9h4.5a3 3 0 0 1 0 6H8V9Z" stroke="var(--accent-blue)" strokeWidth="1.5" />
          <path d="M14 15h2.5a3 3 0 0 1 0 6H8v-6" stroke="var(--accent-blue)" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>

      <div className={styles.navItems}>
        {navItems.map((item) => {
          const isActive = item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
              title={item.label}
            >
              {isActive && <span className={styles.indicator} />}
              <NavIcon name={item.icon} />
              {item.icon === 'notifications' && <span className={styles.badge} />}
            </Link>
          );
        })}
      </div>

      <div className={styles.bottom}>
        <button className={styles.navItem} title="Settings">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="10" cy="10" r="2.5" />
            <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M3.99 3.99l1.42 1.42M14.59 14.59l1.42 1.42M3.99 16.01l1.42-1.42M14.59 5.41l1.42-1.42" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
