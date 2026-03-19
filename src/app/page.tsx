import { TopBar } from '@/components/shell/TopBar';

export default function ActionQueuePage() {
  return (
    <>
      <TopBar title="Action Queue" subtitle="3 pending" />
      <div style={{ padding: '32px 28px', color: 'var(--text-secondary)', fontSize: '13px' }}>
        Action Queue — Phase 2
      </div>
    </>
  );
}
