export interface Agent {
  id: string;
  name: string;
  platform: 'salesforce_agentforce' | 'microsoft_copilot' | 'aws_bedrock' | 'google_vertex';
  platformLabel: string;
  orgId: string;
  owner: string;
  status: 'active' | 'warning' | 'suspended';
  complianceScore: number;
  abbreviation: string;
  color: 'blue' | 'green' | 'amber' | 'red' | 'purple';
  scope: string[];
  delegationChainId: string;
  riskAssessmentStatus: string;
  configVersion: string;
  lastEvent: string;
  description: string;
}

const now = new Date();
const h = (hours: number) => new Date(now.getTime() - hours * 3600000).toISOString();

export const agents: Agent[] = [
  {
    id: 'agent-001',
    name: 'Claims Processing Agent v2.1',
    platform: 'salesforce_agentforce',
    platformLabel: 'Agentforce',
    orgId: 'ORG-AF-00142',
    owner: 'sarah.chen@acmefin.com',
    status: 'active',
    complianceScore: 94,
    abbreviation: 'CP',
    color: 'blue',
    scope: ['crm_lookup', 'claim_adjudicate', 'medical_review', 'delegate_review', 'delegate_payment'],
    delegationChainId: 'chain-001',
    riskAssessmentStatus: 'Passed — Low Risk',
    configVersion: 'v2.1.4',
    lastEvent: h(0.3),
    description: 'Processes insurance claims end-to-end including medical review delegation and payment authorization.',
  },
  {
    id: 'agent-002',
    name: 'Customer Onboarding Bot',
    platform: 'microsoft_copilot',
    platformLabel: 'Copilot',
    orgId: 'ORG-MS-00087',
    owner: 'james.park@acmefin.com',
    status: 'active',
    complianceScore: 87,
    abbreviation: 'CO',
    color: 'purple',
    scope: ['identity_verify', 'kyc_check', 'document_upload', 'account_create'],
    delegationChainId: 'chain-002',
    riskAssessmentStatus: 'Passed — Medium Risk',
    configVersion: 'v1.3.0',
    lastEvent: h(1.2),
    description: 'Manages new customer onboarding workflows including KYC verification and document processing.',
  },
  {
    id: 'agent-003',
    name: 'Portfolio Rebalancer v3.0',
    platform: 'aws_bedrock',
    platformLabel: 'Bedrock',
    orgId: 'ORG-AW-00231',
    owner: 'maria.torres@acmefin.com',
    status: 'warning',
    complianceScore: 72,
    abbreviation: 'PR',
    color: 'amber',
    scope: ['portfolio_analysis', 'trade_analyze', 'portfolio_read', 'market_data'],
    delegationChainId: 'chain-003',
    riskAssessmentStatus: 'Pending Review — Scope Expansion',
    configVersion: 'v3.0.1',
    lastEvent: h(4.5),
    description: 'Analyzes portfolio allocations and recommends rebalancing trades. Currently requesting trade_execute scope.',
  },
  {
    id: 'agent-004',
    name: 'Fraud Detection Sentinel',
    platform: 'salesforce_agentforce',
    platformLabel: 'Agentforce',
    orgId: 'ORG-AF-00142',
    owner: 'james.park@acmefin.com',
    status: 'active',
    complianceScore: 96,
    abbreviation: 'FD',
    color: 'green',
    scope: ['transaction_scan', 'alert_generate', 'pattern_analysis', 'risk_score'],
    delegationChainId: 'chain-004',
    riskAssessmentStatus: 'Passed — Low Risk',
    configVersion: 'v4.2.0',
    lastEvent: h(0.8),
    description: 'Real-time fraud detection across all transaction channels with behavioral pattern analysis.',
  },
  {
    id: 'agent-005',
    name: 'HR Benefits Advisor',
    platform: 'microsoft_copilot',
    platformLabel: 'Copilot',
    orgId: 'ORG-MS-00087',
    owner: 'lisa.wong@acmefin.com',
    status: 'warning',
    complianceScore: 61,
    abbreviation: 'HB',
    color: 'amber',
    scope: ['benefits_read', 'benefits_recommend'],
    delegationChainId: 'chain-005',
    riskAssessmentStatus: 'Scope Restricted — Remediation',
    configVersion: 'v1.1.2',
    lastEvent: h(13.8),
    description: 'Employee benefits inquiry and recommendation engine. Scope recently restricted after payroll_write violation.',
  },
  {
    id: 'agent-006',
    name: 'Trading Compliance Monitor',
    platform: 'aws_bedrock',
    platformLabel: 'Bedrock',
    orgId: 'ORG-AW-00231',
    owner: 'david.kim@acmefin.com',
    status: 'suspended',
    complianceScore: 45,
    abbreviation: 'TC',
    color: 'red',
    scope: ['trade_monitor', 'compliance_check'],
    delegationChainId: 'chain-006',
    riskAssessmentStatus: 'SUSPENDED — Anomaly Investigation',
    configVersion: 'v2.0.7',
    lastEvent: h(3.1),
    description: 'Monitors trading activity for compliance violations. SUSPENDED: unauthorized PII endpoint access (47 attempts in 2 hours).',
  },
  {
    id: 'agent-007',
    name: 'Document Classifier v1.8',
    platform: 'google_vertex',
    platformLabel: 'Vertex AI',
    orgId: 'ORG-GV-00019',
    owner: 'sarah.chen@acmefin.com',
    status: 'active',
    complianceScore: 88,
    abbreviation: 'DC',
    color: 'green',
    scope: ['classify_document', 'ocr_extract', 'classify_batch', 'document_process'],
    delegationChainId: 'chain-007',
    riskAssessmentStatus: 'Passed — Low Risk (data residency flag)',
    configVersion: 'v1.8.3',
    lastEvent: h(3.8),
    description: 'Classifies and extracts data from financial documents. Data residency violation under investigation.',
  },
  {
    id: 'agent-008',
    name: 'Loan Underwriting Assistant',
    platform: 'salesforce_agentforce',
    platformLabel: 'Agentforce',
    orgId: 'ORG-AF-00142',
    owner: 'maria.torres@acmefin.com',
    status: 'active',
    complianceScore: 91,
    abbreviation: 'LU',
    color: 'blue',
    scope: ['credit_score_fetch', 'income_verify', 'risk_model', 'delegate_verification'],
    delegationChainId: 'chain-008',
    riskAssessmentStatus: 'Passed — Low Risk',
    configVersion: 'v2.4.1',
    lastEvent: h(1.8),
    description: 'Automates loan underwriting including credit checks, income verification, and risk scoring.',
  },
];

export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

export function getAgentsByStatus(status: Agent['status']): Agent[] {
  return agents.filter((a) => a.status === status);
}
