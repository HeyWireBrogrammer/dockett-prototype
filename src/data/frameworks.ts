export interface ArticleScore {
  article: string;
  score: number;
  evidence: string[];
}

export interface FrameworkScore {
  agentId: string;
  framework: string;
  score: number;
  articleScores?: ArticleScore[];
}

export interface Framework {
  id: string;
  name: string;
  shortName: string;
  overallScore: number;
  agentsCovered: number;
  deadline?: string;
  daysToDeadline?: number;
}

export const frameworks: Framework[] = [
  { id: 'eu-ai-act', name: 'EU AI Act', shortName: 'EU AI Act', overallScore: 76, agentsCovered: 8, deadline: '2026-08-01', daysToDeadline: 135 },
  { id: 'finra-3110', name: 'FINRA Rule 3110', shortName: 'FINRA 3110', overallScore: 82, agentsCovered: 5, deadline: '2026-06-30', daysToDeadline: 103 },
  { id: 'hipaa', name: 'HIPAA', shortName: 'HIPAA', overallScore: 89, agentsCovered: 4 },
  { id: 'sox-404', name: 'SOX Section 404', shortName: 'SOX 404', overallScore: 71, agentsCovered: 6, deadline: '2026-12-31', daysToDeadline: 287 },
  { id: 'internal-gov', name: 'Internal Governance Policy', shortName: 'Internal Gov', overallScore: 84, agentsCovered: 8 },
];

// Heatmap: agent × framework scores
export const heatmapData: FrameworkScore[] = [
  // Claims Processing Agent
  { agentId: 'agent-001', framework: 'EU AI Act', score: 91 },
  { agentId: 'agent-001', framework: 'FINRA 3110', score: 94 },
  { agentId: 'agent-001', framework: 'HIPAA', score: 96 },
  { agentId: 'agent-001', framework: 'SOX 404', score: 88 },
  { agentId: 'agent-001', framework: 'Internal Gov', score: 97 },

  // Customer Onboarding Bot
  { agentId: 'agent-002', framework: 'EU AI Act', score: 84 },
  { agentId: 'agent-002', framework: 'FINRA 3110', score: 87 },
  { agentId: 'agent-002', framework: 'HIPAA', score: 91 },
  { agentId: 'agent-002', framework: 'SOX 404', score: 79 },
  { agentId: 'agent-002', framework: 'Internal Gov', score: 88 },

  // Portfolio Rebalancer
  { agentId: 'agent-003', framework: 'EU AI Act', score: 68 },
  { agentId: 'agent-003', framework: 'FINRA 3110', score: 74 },
  { agentId: 'agent-003', framework: 'SOX 404', score: 65 },
  { agentId: 'agent-003', framework: 'Internal Gov', score: 72 },

  // Fraud Detection Sentinel
  { agentId: 'agent-004', framework: 'EU AI Act', score: 93 },
  { agentId: 'agent-004', framework: 'FINRA 3110', score: 97 },
  { agentId: 'agent-004', framework: 'HIPAA', score: 94 },
  { agentId: 'agent-004', framework: 'SOX 404', score: 90 },
  { agentId: 'agent-004', framework: 'Internal Gov', score: 98 },

  // HR Benefits Advisor
  { agentId: 'agent-005', framework: 'EU AI Act', score: 55 },
  { agentId: 'agent-005', framework: 'HIPAA', score: 63 },
  { agentId: 'agent-005', framework: 'Internal Gov', score: 58 },

  // Trading Compliance Monitor
  { agentId: 'agent-006', framework: 'EU AI Act', score: 38 },
  { agentId: 'agent-006', framework: 'FINRA 3110', score: 42 },
  { agentId: 'agent-006', framework: 'SOX 404', score: 35 },
  { agentId: 'agent-006', framework: 'Internal Gov', score: 41 },

  // Document Classifier
  { agentId: 'agent-007', framework: 'EU AI Act', score: 86 },
  { agentId: 'agent-007', framework: 'HIPAA', score: 90 },
  { agentId: 'agent-007', framework: 'SOX 404', score: 82 },
  { agentId: 'agent-007', framework: 'Internal Gov', score: 89 },

  // Loan Underwriting Assistant
  { agentId: 'agent-008', framework: 'EU AI Act', score: 88 },
  { agentId: 'agent-008', framework: 'FINRA 3110', score: 92 },
  { agentId: 'agent-008', framework: 'HIPAA', score: 93 },
  { agentId: 'agent-008', framework: 'SOX 404', score: 85 },
  { agentId: 'agent-008', framework: 'Internal Gov', score: 91 },
];

export function getScoreColor(score: number): string {
  if (score >= 90) return 'var(--accent-green)';
  if (score >= 80) return 'rgba(52, 211, 153, 0.6)';
  if (score >= 60) return 'var(--accent-amber)';
  if (score >= 40) return 'rgba(248, 113, 113, 0.6)';
  return 'var(--accent-red)';
}

export function getScoreBg(score: number): string {
  if (score >= 90) return 'var(--accent-green-dim)';
  if (score >= 80) return 'rgba(52, 211, 153, 0.06)';
  if (score >= 60) return 'var(--accent-amber-dim)';
  if (score >= 40) return 'rgba(248, 113, 113, 0.06)';
  return 'var(--accent-red-dim)';
}
