'use client';

import { useState, useRef, useEffect } from 'react';
import { useEventStream } from '@/hooks/useEventStream';
import { EventRow } from './EventRow';
import { ProofChainVisualizer } from './ProofChainVisualizer';
import { FilterChip } from '@/components/shared/FilterChip';
import styles from './EventTimeline.module.css';

const filters = [
  { key: 'all', label: 'All', color: undefined },
  { key: 'runtime', label: 'Attested', color: 'var(--accent-green)' },
  { key: 'anomaly', label: 'Anomaly', color: 'var(--accent-red)' },
  { key: 'pending', label: 'Pending', color: 'var(--accent-amber)' },
  { key: 'oversight', label: 'Oversight', color: 'var(--accent-purple)' },
];

interface EventTimelineProps {
  compact?: boolean;
  maxEvents?: number;
}

export function EventTimeline({ compact = false, maxEvents }: EventTimelineProps) {
  const { events, isLive, setIsLive } = useEventStream({
    intervalMs: 4000,
    maxEvents: maxEvents || 50,
  });
  const [activeFilter, setActiveFilter] = useState('all');
  const [proofTarget, setProofTarget] = useState<{ eventId: string; sctHash: string } | null>(null);
  const [newEventIds, setNewEventIds] = useState<Set<string>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevEventCountRef = useRef(events.length);

  // Track new events for animation
  useEffect(() => {
    if (events.length > prevEventCountRef.current) {
      const newIds = new Set<string>();
      const diff = events.length - prevEventCountRef.current;
      for (let i = 0; i < diff; i++) {
        newIds.add(events[i].id);
      }
      setNewEventIds(newIds);
      setTimeout(() => setNewEventIds(new Set()), 400);
    }
    prevEventCountRef.current = events.length;
  }, [events]);

  const filtered = activeFilter === 'all'
    ? events
    : events.filter((e) => e.category === activeFilter);

  return (
    <div className={`${styles.timeline} ${compact ? styles.compact : ''}`}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h3 className={styles.title}>Event Timeline</h3>
          <button
            className={`${styles.liveIndicator} ${isLive ? styles.live : ''}`}
            onClick={() => setIsLive(!isLive)}
          >
            <span className={styles.liveDot} />
            {isLive ? 'Live' : 'Paused'}
          </button>
        </div>
        <div className={styles.filters}>
          {filters.map((f) => (
            <FilterChip
              key={f.key}
              label={f.label}
              color={f.color}
              active={activeFilter === f.key}
              onClick={() => setActiveFilter(f.key)}
            />
          ))}
        </div>
      </div>

      <div className={styles.events} ref={scrollRef}>
        {filtered.map((event, i) => (
          <EventRow
            key={event.id}
            event={event}
            isNew={newEventIds.has(event.id)}
            isLast={i === filtered.length - 1}
            onProofClick={(eventId, sctHash) => setProofTarget({ eventId, sctHash })}
          />
        ))}
      </div>

      {proofTarget && (
        <ProofChainVisualizer
          eventId={proofTarget.eventId}
          sctHash={proofTarget.sctHash}
          onClose={() => setProofTarget(null)}
        />
      )}
    </div>
  );
}
