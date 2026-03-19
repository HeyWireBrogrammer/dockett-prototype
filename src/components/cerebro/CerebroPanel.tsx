'use client';

import { useState, useRef, useEffect } from 'react';
import { useCerebro } from '@/hooks/useCerebro';
import { CerebroMessage } from './CerebroMessage';
import { CerebroSuggestions } from './CerebroSuggestions';
import styles from './CerebroPanel.module.css';

interface CerebroPanelProps {
  isOpen: boolean;
}

export function CerebroPanel({ isOpen }: CerebroPanelProps) {
  const { messages, isLoading, sendMessage } = useCerebro();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    sendMessage(trimmed);
  }

  function handleSuggestion(query: string) {
    setInput(query);
    inputRef.current?.focus();
  }

  if (!isOpen) return null;

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="cerebro-grad" x1="0" y1="0" x2="24" y2="24">
                <stop offset="0%" stopColor="var(--accent-blue)" />
                <stop offset="100%" stopColor="var(--accent-purple)" />
              </linearGradient>
            </defs>
            <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.2 6-.5.3-.8 1-.8 1.6V18a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.4c0-.6-.3-1.3-.8-1.6A7 7 0 0 1 12 2Z" stroke="url(#cerebro-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 22h4" stroke="url(#cerebro-grad)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className={styles.headerText}>
          <span className={styles.headerTitle}>Cerebro</span>
          <span className={styles.headerSubtitle}>AI Compliance Assistant</span>
        </div>
      </div>

      {/* Messages */}
      <div className={styles.messages} ref={scrollRef}>
        {messages.map((msg) => (
          <CerebroMessage key={msg.id} message={msg} />
        ))}

        {isLoading && (
          <div className={styles.loading}>
            <span className={styles.loadingDot} />
            <span className={styles.loadingDot} />
            <span className={styles.loadingDot} />
          </div>
        )}

        {messages.length === 1 && !isLoading && (
          <CerebroSuggestions onSelect={handleSuggestion} />
        )}
      </div>

      {/* Input */}
      <div className={styles.inputBar}>
        <input
          ref={inputRef}
          className={styles.input}
          type="text"
          placeholder="Ask about compliance, agents, or events..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
          disabled={isLoading}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10h12" />
            <path d="m12 4 6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
