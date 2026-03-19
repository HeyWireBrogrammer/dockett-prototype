'use client';

import { useState } from 'react';
import { CerebroToggle } from './CerebroToggle';
import { CerebroPanel } from './CerebroPanel';

export function CerebroProvider() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <CerebroPanel isOpen={isOpen} />
      <CerebroToggle isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
    </>
  );
}
