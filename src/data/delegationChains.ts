export interface DelegationNode {
  id: string;
  label: string;
  role: string;
  type: 'human' | 'agent' | 'sub-agent';
  scopeGranted: string[];
  signatureHash: string;
  timestamp: string;
}

export interface DelegationChainData {
  id: string;
  agentId: string;
  nodes: DelegationNode[];
}

const now = new Date();
const d = (days: number) => new Date(now.getTime() - days * 86400000).toISOString();

export const delegationChains: DelegationChainData[] = [
  {
    id: 'chain-001',
    agentId: 'agent-001',
    nodes: [
      { id: 'n1', label: 'Sarah Chen', role: 'VP Claims Operations', type: 'human', scopeGranted: ['claims_full_access', 'medical_review', 'payment_auth'], signatureHash: '0x4a1b2c3d...', timestamp: d(120) },
      { id: 'n2', label: 'Claims Processing Agent v2.1', role: 'Primary Agent', type: 'agent', scopeGranted: ['crm_lookup', 'claim_adjudicate', 'delegate_review', 'delegate_payment'], signatureHash: '0x7e8f9a0b...', timestamp: d(90) },
      { id: 'n3', label: 'Medical Review Sub-Agent', role: 'Delegated Sub-Agent', type: 'sub-agent', scopeGranted: ['medical_review'], signatureHash: '0x2c3d4e5f...', timestamp: d(90) },
    ],
  },
  {
    id: 'chain-004',
    agentId: 'agent-004',
    nodes: [
      { id: 'n1', label: 'James Park', role: 'CISO', type: 'human', scopeGranted: ['security_operations_full'], signatureHash: '0x1a2b3c4d...', timestamp: d(200) },
      { id: 'n2', label: 'Security Operations Suite', role: 'Platform Agent', type: 'agent', scopeGranted: ['transaction_scan', 'alert_generate', 'pattern_analysis'], signatureHash: '0x5e6f7a8b...', timestamp: d(180) },
      { id: 'n3', label: 'Fraud Detection Sentinel', role: 'Specialized Agent', type: 'agent', scopeGranted: ['transaction_scan', 'alert_generate', 'pattern_analysis', 'risk_score'], signatureHash: '0x9c0d1e2f...', timestamp: d(160) },
    ],
  },
  {
    id: 'chain-006',
    agentId: 'agent-006',
    nodes: [
      { id: 'n1', label: 'David Kim', role: 'Head of Trading Compliance', type: 'human', scopeGranted: ['trade_monitoring_full'], signatureHash: '0x3b4c5d6e...', timestamp: d(150) },
      { id: 'n2', label: 'Trading Compliance Monitor', role: 'Primary Agent', type: 'agent', scopeGranted: ['trade_monitor', 'compliance_check'], signatureHash: '0x7f8a9b0c...', timestamp: d(140) },
    ],
  },
];

export function getDelegationChain(chainId: string): DelegationChainData | undefined {
  return delegationChains.find((c) => c.id === chainId);
}
