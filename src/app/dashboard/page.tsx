import { TopBar } from '@/components/shell/TopBar';

export default function DashboardPage() {
  return (
    <>
      <TopBar title="Overview" subtitle="Real-time" />
      <div style={{ padding: '32px 28px', color: 'var(--text-secondary)', fontSize: '13px' }}>
        Dashboard — Phase 4
      </div>
    </>
  );
}
