'use client';

import { useState } from 'react';
import { generateProofChain } from '@/data/proofChains';
import type { ProofChain, ProofStep } from '@/data/proofChains';
import { truncateHash } from '@/lib/mockHashes';
import styles from './ProofChainVisualizer.module.css';

interface ProofChainVisualizerProps {
  eventId: string;
  sctHash: string;
  onClose: () => void;
}

const colorMap: Record<string, string> = {
  blue: 'var(--accent-blue)',
  purple: 'var(--accent-purple)',
  green: 'var(--accent-green)',
  amber: 'var(--accent-amber)',
};

const dimMap: Record<string, string> = {
  blue: 'var(--accent-blue-dim)',
  purple: 'var(--accent-purple-dim)',
  green: 'var(--accent-green-dim)',
  amber: 'var(--accent-amber-dim)',
};

function StepIcon({ color }: { color: string }) {
  const iconColor = colorMap[color];
  switch (color) {
    case 'blue':
      return (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6v4l2.5 2.5" />
        </svg>
      );
    case 'purple':
      return (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="7" r="3" />
          <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        </svg>
      );
    case 'green':
      return (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2 4 5v4.5c0 4 2.5 7 6 8.5 3.5-1.5 6-4.5 6-8.5V5l-6-3Z" />
          <path d="m7.5 10 2 2 3.5-3.5" />
        </svg>
      );
    case 'amber':
      return (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="12" height="12" rx="2" />
          <path d="M4 9h12" />
          <path d="M9 4v12" />
        </svg>
      );
    default:
      return null;
  }
}

export function ProofChainVisualizer({ eventId, sctHash, onClose }: ProofChainVisualizerProps) {
  const chain = generateProofChain(eventId, sctHash);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [copied, setCopied] = useState<number | null>(null);

  function handleCopyHash(hash: string, index: number) {
    navigator.clipboard.writeText(hash);
    setCopied(index);
    setTimeout(() => setCopied(null), 1500);
  }

  function handleExport() {
    const exportData = {
      eventId: chain.eventId,
      proofChain: chain.steps.map((s) => ({ label: s.label, hash: s.hash })),
      merkleLeafIndex: chain.merkleLeafIndex,
      treeHead: chain.treeHead,
      treeSize: chain.treeSize,
      exportedAt: new Date().toISOString(),
      verificationInstructions: 'Submit this JSON to any SCT-compatible verifier to independently confirm attestation.',
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `proof-chain-${eventId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>Proof Chain Verification</h3>
            <span className={styles.eventId}>Event: {eventId}</span>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        </div>

        <div className={styles.steps}>
          {chain.steps.map((step, i) => (
            <div key={i} className={styles.step} style={{ animationDelay: `${i * 100}ms` }}>
              <div className={styles.stepLine}>
                <div
                  className={styles.stepIcon}
                  style={{ background: dimMap[step.color], borderColor: `${colorMap[step.color]}33` }}
                >
                  <StepIcon color={step.color} />
                </div>
                {i < 3 && <div className={styles.connector} />}
              </div>

              <div className={styles.stepContent}>
                <button
                  className={styles.stepHeader}
                  onClick={() => setExpandedStep(expandedStep === i ? null : i)}
                >
                  <span className={styles.stepNumber} style={{ color: colorMap[step.color] }}>{i + 1}</span>
                  <span className={styles.stepLabel} style={{ color: colorMap[step.color] }}>{step.label}</span>
                  <svg
                    width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"
                    style={{ transform: expandedStep === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 150ms ease' }}
                  >
                    <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <button
                  className={styles.hashLine}
                  onClick={() => handleCopyHash(step.hash, i)}
                  title="Click to copy full hash"
                >
                  <span className={styles.hashValue}>{truncateHash(step.hash, 12)}</span>
                  {copied === i ? (
                    <span className={styles.copiedLabel}>Copied!</span>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="6" y="6" width="10" height="10" rx="2" />
                      <path d="M14 6V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h1" />
                    </svg>
                  )}
                </button>

                {expandedStep === i && (
                  <p className={styles.stepDetail}>{step.detail}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.treeInfo}>
          <div className={styles.treeRow}>
            <span className={styles.treeLabel}>Merkle Leaf</span>
            <span className={styles.treeValue}>#{chain.merkleLeafIndex.toLocaleString()}</span>
          </div>
          <div className={styles.treeRow}>
            <span className={styles.treeLabel}>Tree Size</span>
            <span className={styles.treeValue}>{chain.treeSize.toLocaleString()}</span>
          </div>
          <div className={styles.treeRow}>
            <span className={styles.treeLabel}>Tree Head</span>
            <span className={styles.treeValue}>{truncateHash(chain.treeHead, 12)}</span>
          </div>
        </div>

        <button className={styles.exportBtn} onClick={handleExport}>
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 13v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2" />
            <path d="M10 3v9" />
            <path d="m7 9 3 3 3-3" />
          </svg>
          Verify Independently
        </button>
      </div>
    </div>
  );
}
