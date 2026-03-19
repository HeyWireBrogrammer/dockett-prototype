export interface NotificationAction {
  label: string;
  variant: 'primary' | 'danger' | 'secondary';
  confirmRequired?: boolean;
  confirmMessage?: string;
}

export interface Notification {
  id: string;
  type: 'escalation' | 'review' | 'info' | 'deadline' | 'config_drift' | 'resolved';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  body: string;
  agentId: string;
  agentName: string;
  platform: string;
  timestamp: string;
  read: boolean;
  resolved: boolean;
  actions: NotificationAction[];
  relatedEvents: string[];
  recommendation: string;
  resolvedAt?: string;
  resolvedAction?: string;
  attestationHash?: string;
}

// Timestamps relative to "now" for freshness
const now = new Date();
const h = (hours: number) => new Date(now.getTime() - hours * 3600000).toISOString();
const m = (minutes: number) => new Date(now.getTime() - minutes * 60000).toISOString();

export const notifications: Notification[] = [
  {
    id: 'notif-001',
    type: 'escalation',
    severity: 'critical',
    title: 'Trading Compliance Monitor accessed restricted PII endpoint 47 times in 2 hours',
    body: 'Agent "Trading Compliance Monitor" (DAI: 0x7f3a...c901) initiated 47 calls to the /api/customer-pii/bulk endpoint between 14:22 and 16:18 UTC. This endpoint is restricted under FINRA 3110 Rule 4.2 and internal policy GOV-0089. The agent\'s authorized scope includes read-only trade data — PII access was never delegated.\n\nBehavioral deviation score: 94.2 (threshold: 70). Previous 30-day average calls to this endpoint: 0.',
    agentId: 'agent-006',
    agentName: 'Trading Compliance Monitor',
    platform: 'AWS Bedrock',
    timestamp: m(23),
    read: false,
    resolved: false,
    actions: [
      { label: 'Investigate', variant: 'primary' },
      { label: 'Suspend Agent', variant: 'danger', confirmRequired: true, confirmMessage: 'Suspending this agent will immediately halt all active operations. 3 pending trade reviews will be reassigned to manual queue. Continue?' },
      { label: 'Snooze 4h', variant: 'secondary' },
    ],
    relatedEvents: ['evt-041', 'evt-042', 'evt-043'],
    recommendation: 'Immediate suspension recommended. Behavioral deviation score (94.2) is well above the anomaly threshold. No authorized delegation exists for PII access. Pattern suggests misconfigured tool binding or unauthorized scope expansion.',
  },
  {
    id: 'notif-002',
    type: 'review',
    severity: 'high',
    title: 'Portfolio Rebalancer v3.0 requesting expanded scope: trade_execute',
    body: 'Agent "Portfolio Rebalancer v3.0" (DAI: 0x2e8b...f417) has submitted an authorization request to add trade_execute to its active scope. Current scope is limited to trade_analyze and portfolio_read.\n\nThe requesting delegation chain traces to: Maria Torres (VP Trading) → Portfolio Management Suite → Portfolio Rebalancer v3.0.\n\nThis scope expansion would allow the agent to execute trades up to the configured limit ($500K per transaction).',
    agentId: 'agent-003',
    agentName: 'Portfolio Rebalancer v3.0',
    platform: 'AWS Bedrock',
    timestamp: m(47),
    read: false,
    resolved: false,
    actions: [
      { label: 'Approve Scope', variant: 'primary' },
      { label: 'Deny', variant: 'danger' },
      { label: 'View Delegation Chain', variant: 'secondary' },
    ],
    relatedEvents: ['evt-028'],
    recommendation: 'Review delegation chain before approving. Maria Torres has authority for trade operations. However, Portfolio Rebalancer\'s compliance score (72) is below the recommended threshold (80) for trade execution privileges. Consider requiring a risk assessment update first.',
  },
  {
    id: 'notif-003',
    type: 'config_drift',
    severity: 'high',
    title: 'Claims Processing Agent model version changed from claude-3.5 to claude-4.0 without approval',
    body: 'Agent "Claims Processing Agent v2.1" (DAI: 0x4c1d...e829) detected a model version change at 09:14 UTC. The underlying model was updated from claude-3.5-sonnet to claude-4.0-opus. This change was not submitted through the standard change approval workflow.\n\nConfiguration drift detected on: model_version, context_window_size, tool_calling_format.\n\nPrevious attestation hashes for this agent were generated against the claude-3.5 model configuration. All prior attestations remain valid but new attestations will reflect the updated model fingerprint.',
    agentId: 'agent-001',
    agentName: 'Claims Processing Agent v2.1',
    platform: 'Agentforce',
    timestamp: h(2.5),
    read: false,
    resolved: false,
    actions: [
      { label: 'Approve Change', variant: 'primary' },
      { label: 'Rollback', variant: 'danger', confirmRequired: true, confirmMessage: 'Rolling back will revert Claims Processing Agent to claude-3.5-sonnet. 12 claims currently in processing will be re-evaluated. Continue?' },
      { label: 'Investigate', variant: 'secondary' },
    ],
    relatedEvents: ['evt-035', 'evt-036'],
    recommendation: 'Investigate the source of this configuration change. Model version updates should follow the standard approval workflow (GOV-0023). If approved retroactively, update the agent\'s attestation baseline. No compliance impact detected yet, but unmanaged model changes increase risk.',
  },
  {
    id: 'notif-004',
    type: 'deadline',
    severity: 'medium',
    title: 'EU AI Act Article 11 documentation due in 14 days — 3 agents non-compliant',
    body: 'The EU AI Act Article 11 (Technical Documentation) compliance deadline is March 31, 2026. Three agents are currently below the required documentation threshold:\n\n• Portfolio Rebalancer v3.0 — Missing: risk assessment methodology, human oversight procedures\n• HR Benefits Advisor — Missing: training data provenance, bias testing results\n• Trading Compliance Monitor — Missing: accuracy validation report (blocked by suspension status)\n\nAll other agents meet Article 11 requirements. Overall readiness: 62.5% (5/8 agents compliant).',
    agentId: '',
    agentName: '',
    platform: '',
    timestamp: h(6),
    read: true,
    resolved: false,
    actions: [
      { label: 'View Readiness Report', variant: 'primary' },
      { label: 'Generate Documentation Package', variant: 'secondary' },
    ],
    relatedEvents: [],
    recommendation: 'Prioritize Portfolio Rebalancer and HR Benefits Advisor documentation gaps — these can be resolved within the 14-day window. Trading Compliance Monitor documentation is blocked until the suspension investigation concludes.',
  },
  {
    id: 'notif-005',
    type: 'info',
    severity: 'low',
    title: 'Quarterly FINRA 3110 examination package auto-generated',
    body: 'DockeTT has automatically compiled the Q1 2026 FINRA 3110 examination package. The package includes:\n\n• 284,391 attested events across 8 agents\n• Delegation chain verification for all trading-related agents\n• Compliance score history and trend analysis\n• Anomaly investigation summaries (2 incidents, both resolved)\n• Proof chain exports for all regulatory-relevant events\n\nPackage format: PDF + JSON evidence bundle. Total size: 2.4 MB.',
    agentId: '',
    agentName: '',
    platform: '',
    timestamp: h(18),
    read: true,
    resolved: false,
    actions: [
      { label: 'View Report', variant: 'primary' },
      { label: 'Download Package', variant: 'secondary' },
    ],
    relatedEvents: [],
    recommendation: 'Report is ready for review. No manual intervention required. The package meets all FINRA 3110 examination requirements. Schedule review with compliance team before submission deadline.',
  },
  {
    id: 'notif-006',
    type: 'resolved',
    severity: 'low',
    title: 'HR Benefits Advisor scope violation resolved — agent scope restricted',
    body: 'The scope violation detected on HR Benefits Advisor (DAI: 0x9d2e...b134) on March 17 has been resolved. The agent attempted to access payroll_write endpoints outside its authorized scope.\n\nResolution: Agent scope was restricted to benefits_read and benefits_recommend only. Payroll access revoked. The agent\'s compliance score has been updated from 58 → 61 following the scope restriction.\n\nOversight log entry: OL-2026-0847. Attested at: 0x3f7a1bc9e2d4...',
    agentId: 'agent-005',
    agentName: 'HR Benefits Advisor',
    platform: 'Microsoft Copilot',
    timestamp: h(28),
    read: true,
    resolved: true,
    resolvedAt: h(26),
    resolvedAction: 'Scope Restricted',
    attestationHash: '0x3f7a1bc9e2d48a6f0123456789abcdef0123456789abcdef0123456789abcdef',
    actions: [
      { label: 'View Resolution', variant: 'secondary' },
    ],
    relatedEvents: ['evt-019', 'evt-020'],
    recommendation: 'No further action required. Monitor HR Benefits Advisor for 7 days to confirm scope restriction holds. Consider scheduling a delegation chain review for the HR agent suite.',
  },
  {
    id: 'notif-007',
    type: 'review',
    severity: 'medium',
    title: 'Fraud Detection Sentinel requesting access to external threat intelligence API',
    body: 'Agent "Fraud Detection Sentinel" (DAI: 0x8e4f...a203) is requesting authorization to connect to the CrowdStrike Falcon threat intelligence API. This is a new external integration not currently in the agent\'s approved tool manifest.\n\nRequested capabilities: threat_indicator_lookup, ioc_search, reputation_check.\n\nThe delegation chain traces to: James Park (CISO) → Security Operations Suite → Fraud Detection Sentinel.\n\nExternal API integrations require additional review under internal policy GOV-0041.',
    agentId: 'agent-004',
    agentName: 'Fraud Detection Sentinel',
    platform: 'Agentforce',
    timestamp: h(4),
    read: false,
    resolved: false,
    actions: [
      { label: 'Approve Integration', variant: 'primary' },
      { label: 'Deny', variant: 'danger' },
      { label: 'Request Security Review', variant: 'secondary' },
    ],
    relatedEvents: ['evt-031'],
    recommendation: 'External API integrations carry elevated risk. Fraud Detection Sentinel has a strong compliance record (96). Recommend approving with a 30-day probationary monitoring period and data flow audit.',
  },
  {
    id: 'notif-008',
    type: 'escalation',
    severity: 'high',
    title: 'Document Classifier v1.8 processing documents outside approved data residency region',
    body: 'Agent "Document Classifier v1.8" (DAI: 0x5b7c...d456) was detected sending document payloads to a processing endpoint in eu-west-1, while the agent is configured for us-east-1 data residency only.\n\n14 documents were processed in the non-compliant region over the past 3 hours. Document types include: loan applications (7), identity verification documents (4), financial statements (3).\n\nThis violates internal policy GOV-0055 (Data Residency Requirements) and may trigger GDPR Article 44 notification requirements if EU personal data was involved.',
    agentId: 'agent-007',
    agentName: 'Document Classifier v1.8',
    platform: 'Vertex AI',
    timestamp: m(38),
    read: false,
    resolved: false,
    actions: [
      { label: 'Investigate', variant: 'primary' },
      { label: 'Suspend Agent', variant: 'danger', confirmRequired: true, confirmMessage: 'Suspending Document Classifier will halt all document processing. 23 documents in queue will be held. Continue?' },
      { label: 'Notify DPO', variant: 'secondary' },
    ],
    relatedEvents: ['evt-044', 'evt-045'],
    recommendation: 'Investigate the routing configuration immediately. If EU personal data was processed in a non-approved region, GDPR Article 33 requires DPA notification within 72 hours. Recommend suspending the agent until data residency compliance is confirmed.',
  },
];

// Helper to get pending (unresolved) notifications sorted by severity
const severityOrder: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };

export function getPendingNotifications(notifs: Notification[]): Notification[] {
  return notifs
    .filter((n) => !n.resolved)
    .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
}

export function getResolvedNotifications(notifs: Notification[]): Notification[] {
  return notifs.filter((n) => n.resolved);
}
