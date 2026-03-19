import { TopBar } from '@/components/shell/TopBar';

export default function AgentsPage() {
  return (
    <>
      <TopBar title="Agent Inventory" subtitle="847 agents" />
      <div style={{ padding: '32px 28px', color: 'var(--text-secondary)', fontSize: '13px' }}>
        Agent Inventory — Phase 4
      </div>
    </>
  );
}
