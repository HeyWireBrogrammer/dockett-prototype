'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { initialEvents, streamEvents } from '@/data/events';
import type { DockeTTEvent } from '@/data/events';

interface UseEventStreamOptions {
  intervalMs?: number;
  maxEvents?: number;
  autoStream?: boolean;
}

export function useEventStream({
  intervalMs = 4000,
  maxEvents = 50,
  autoStream = true,
}: UseEventStreamOptions = {}) {
  const [events, setEvents] = useState<DockeTTEvent[]>(initialEvents);
  const [isLive, setIsLive] = useState(autoStream);
  const streamIndexRef = useRef(0);

  const addEvent = useCallback((event: DockeTTEvent) => {
    setEvents((prev) => {
      const updated = [event, ...prev];
      return updated.slice(0, maxEvents);
    });
  }, [maxEvents]);

  useEffect(() => {
    if (!isLive) return;

    const timer = setInterval(() => {
      const idx = streamIndexRef.current % streamEvents.length;
      const template = streamEvents[idx];

      const newEvent: DockeTTEvent = {
        ...template,
        id: `${template.id}-${Date.now()}`,
        timestamp: new Date().toISOString(),
      };

      addEvent(newEvent);
      streamIndexRef.current += 1;
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isLive, intervalMs, addEvent]);

  return {
    events,
    isLive,
    setIsLive,
    addEvent,
  };
}
