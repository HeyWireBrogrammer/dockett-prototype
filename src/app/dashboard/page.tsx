'use client';

import { TopBar } from '@/components/shell/TopBar';
import { EventTimeline } from '@/components/events/EventTimeline';

export default function DashboardPage() {
  return (
    <>
      <TopBar title="Overview" subtitle="Real-time" />
      <div style={{ height: 'calc(100vh - 57px)' }}>
        <EventTimeline maxEvents={30} />
      </div>
    </>
  );
}
