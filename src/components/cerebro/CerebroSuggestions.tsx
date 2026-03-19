'use client';

import styles from './CerebroSuggestions.module.css';

const suggestions = [
  'Show me all agents that accessed PII this week',
  'Are we ready for the EU AI Act audit?',
  'Explain why Trading Compliance Monitor was flagged',
  'Generate the FINRA exam package',
];

interface CerebroSuggestionsProps {
  onSelect: (query: string) => void;
}

export function CerebroSuggestions({ onSelect }: CerebroSuggestionsProps) {
  return (
    <div className={styles.suggestions}>
      {suggestions.map((q) => (
        <button key={q} className={styles.chip} onClick={() => onSelect(q)}>
          {q}
        </button>
      ))}
    </div>
  );
}
