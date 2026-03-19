import { TopBar } from '@/components/shell/TopBar';

export default function AgentDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <TopBar title="Agent Detail" subtitle={params.id} />
      <div style={{ padding: '32px 28px', color: 'var(--text-secondary)', fontSize: '13px' }}>
        Agent Detail — Phase 4
      </div>
    </>
  );
}
