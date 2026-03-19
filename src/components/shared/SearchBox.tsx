'use client';

import { useState } from 'react';
import styles from './SearchBox.module.css';

interface SearchBoxProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
}

export function SearchBox({ placeholder = 'Search...', onSearch }: SearchBoxProps) {
  const [value, setValue] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
    onSearch?.(e.target.value);
  }

  return (
    <div className={styles.container}>
      <svg className={styles.icon} width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 4 4" />
      </svg>
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}
