import { TopBar } from '@/components/shell/TopBar';
import { ActionQueue } from '@/components/notifications/ActionQueue';

export default function ActionQueuePage() {
  return (
    <>
      <TopBar title="Action Queue" subtitle="3 pending" />
      <ActionQueue />
    </>
  );
}
