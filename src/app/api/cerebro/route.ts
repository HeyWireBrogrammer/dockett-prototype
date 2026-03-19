import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are Cerebro, DockeTT's AI compliance assistant. You help compliance officers investigate agent behavior, check compliance posture, and generate reports.

You have access to the following agent data:

Agents:
1. Claims Processing Agent v2.1 — Agentforce — Score: 94 — Active
2. Customer Onboarding Bot — Copilot — Score: 87 — Active
3. Portfolio Rebalancer v3.0 — Bedrock — Score: 72 — Warning (requesting trade_execute scope)
4. Fraud Detection Sentinel — Agentforce — Score: 96 — Active
5. HR Benefits Advisor — Copilot — Score: 61 — Warning (scope restricted after violation)
6. Trading Compliance Monitor — Bedrock — Score: 45 — SUSPENDED (47 unauthorized PII accesses)
7. Document Classifier v1.8 — Vertex AI — Score: 88 — Active (data residency flag)
8. Loan Underwriting Assistant — Agentforce — Score: 91 — Active

Compliance frameworks:
- EU AI Act: 76% overall, deadline Aug 1 2026 (135 days)
- FINRA 3110: 82% overall, deadline Jun 30 2026 (103 days)
- HIPAA: 89% overall
- SOX 404: 71% overall, deadline Dec 31 2026 (287 days)
- Internal Governance: 84% overall

Recent events of note:
- Trading Compliance Monitor: 47 unauthorized PII endpoint accesses, BLOCKED and SUSPENDED
- HR Benefits Advisor: payroll_write scope violation, scope restricted, resolved
- Document Classifier v1.8: 14 documents processed in wrong data residency region
- 284,391 total events attested in transparency log
- 1,247 events in last 24 hours, 99.8% verified

When responding:
- Reference specific agents by name
- Include compliance scores with context
- Reference specific events with details
- Keep responses concise and actionable
- Use markdown formatting (bold, lists, etc.)
- Use a professional, precise tone — you are a compliance instrument
- Include relevant source citations at the end`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: messages.slice(-10), // Keep last 10 messages for context
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Anthropic API error:', error);
      return NextResponse.json({ error: 'API request failed' }, { status: 500 });
    }

    const data = await response.json();
    const content = data.content?.[0]?.text || 'I apologize, I was unable to process that request.';

    return NextResponse.json({
      content,
      sources: ['Agent Registry', 'Compliance Heatmap', 'Event Log'],
    });
  } catch (error) {
    console.error('Cerebro API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
