'use client';

import { useState } from 'react';
import { agents } from '@/data/agents';
import { frameworks, heatmapData, getScoreColor, getScoreBg } from '@/data/frameworks';
import styles from './ComplianceHeatmap.module.css';

export function ComplianceHeatmap() {
  const [selectedCell, setSelectedCell] = useState<{ agentId: string; framework: string } | null>(null);

  function getScore(agentId: string, framework: string): number | null {
    const entry = heatmapData.find((d) => d.agentId === agentId && d.framework === framework);
    return entry ? entry.score : null;
  }

  const selectedAgent = selectedCell ? agents.find((a) => a.id === selectedCell.agentId) : null;
  const selectedScore = selectedCell ? getScore(selectedCell.agentId, selectedCell.framework) : null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Compliance Heatmap</h3>
        <span className={styles.subtitle}>Agent × Framework scores</span>
      </div>

      <div className={styles.grid}>
        {/* Column headers */}
        <div className={styles.cornerCell} />
        {frameworks.map((fw) => (
          <div key={fw.id} className={styles.colHeader}>
            {fw.shortName}
          </div>
        ))}

        {/* Rows */}
        {agents.map((agent) => (
          <>
            <div key={`label-${agent.id}`} className={styles.rowLabel}>
              <span className={styles.agentAbbr} style={{ color: `var(--accent-${agent.color})` }}>
                {agent.abbreviation}
              </span>
              <span className={styles.agentName}>{agent.name.split(' ').slice(0, 2).join(' ')}</span>
            </div>
            {frameworks.map((fw) => {
              const score = getScore(agent.id, fw.shortName);
              const isSelected = selectedCell?.agentId === agent.id && selectedCell?.framework === fw.shortName;

              return (
                <button
                  key={`${agent.id}-${fw.id}`}
                  className={`${styles.cell} ${isSelected ? styles.selectedCell : ''}`}
                  style={
                    score !== null
                      ? { background: getScoreBg(score), color: getScoreColor(score) }
                      : undefined
                  }
                  onClick={() =>
                    score !== null
                      ? setSelectedCell(
                          isSelected ? null : { agentId: agent.id, framework: fw.shortName }
                        )
                      : undefined
                  }
                  disabled={score === null}
                >
                  {score !== null ? score : '—'}
                </button>
              );
            })}
          </>
        ))}
      </div>

      {/* Drill-down panel */}
      {selectedCell && selectedAgent && selectedScore !== null && (
        <div className={styles.drilldown}>
          <div className={styles.drilldownHeader}>
            <span className={styles.drilldownAgent}>{selectedAgent.name}</span>
            <span className={styles.drilldownSep}>×</span>
            <span className={styles.drilldownFramework}>{selectedCell.framework}</span>
          </div>
          <div className={styles.drilldownScore}>
            <span className={styles.drilldownScoreValue} style={{ color: getScoreColor(selectedScore) }}>
              {selectedScore}
            </span>
            <span className={styles.drilldownScoreLabel}>/ 100</span>
          </div>
          <div className={styles.drilldownDetails}>
            <div className={styles.drilldownRow}>
              <span className={styles.drilldownDetailLabel}>Documentation</span>
              <span className={styles.drilldownDetailValue} style={{ color: getScoreColor(Math.min(selectedScore + 5, 100)) }}>
                {Math.min(selectedScore + 5, 100)}%
              </span>
            </div>
            <div className={styles.drilldownRow}>
              <span className={styles.drilldownDetailLabel}>Technical Controls</span>
              <span className={styles.drilldownDetailValue} style={{ color: getScoreColor(selectedScore) }}>
                {selectedScore}%
              </span>
            </div>
            <div className={styles.drilldownRow}>
              <span className={styles.drilldownDetailLabel}>Audit Evidence</span>
              <span className={styles.drilldownDetailValue} style={{ color: getScoreColor(Math.max(selectedScore - 8, 0)) }}>
                {Math.max(selectedScore - 8, 0)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
