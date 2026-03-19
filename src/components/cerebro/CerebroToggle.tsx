'use client';

import styles from './CerebroToggle.module.css';

interface CerebroToggleProps {
  isOpen: boolean;
  onClick: () => void;
}

export function CerebroToggle({ isOpen, onClick }: CerebroToggleProps) {
  return (
    <button className={styles.toggle} onClick={onClick} title={isOpen ? 'Close Cerebro' : 'Open Cerebro'}>
      {isOpen ? (
        <svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 5 10 10M15 5 5 15" />
        </svg>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.2 6-.5.3-.8 1-.8 1.6V18a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.4c0-.6-.3-1.3-.8-1.6A7 7 0 0 1 12 2Z" />
          <path d="M10 22h4" />
          <path d="M9 9h1.5a1.5 1.5 0 0 1 0 3H10" />
          <path d="M14 9h-1" />
        </svg>
      )}
    </button>
  );
}
