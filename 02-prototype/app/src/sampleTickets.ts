export const groups = [
  { title: 'API timeouts', count: 28, accounts: 8, priority: 'P0 candidate', confidence: 'High', impact: 'Scheduled ingestion jobs failed', actions: 'Check incident telemetry and scope now', team: 'Platform Engineering', approval: 'Decide whether to activate incident response', reports: ['Scheduled ingestion returned a 504 after retries.', 'The ingestion job log shows the scheduled run failed.', 'A customer reports having to rerun an ingestion job.'] },
  { title: 'Delayed data refresh', count: 24, accounts: 7, priority: 'P1', confidence: 'High', impact: 'Dashboards displayed stale data', actions: 'Measure queue lag and confirm the freshness target', team: 'Data Platform', approval: 'Approve investigation scope', reports: ['The dashboard still showed the previous ingestion run.', 'Support reproduced stale dashboard data after a completed job.', 'The refresh queue showed pending work while a dashboard remained stale.'] },
  { title: 'SSO setup friction', count: 20, accounts: 6, priority: 'P2', confidence: 'Medium', impact: 'Admins needed help completing setup', actions: 'Test setup guidance with admins', team: 'Identity and Docs', approval: 'Approve a discovery task', reports: ['An admin requested help interpreting the identity provider fields.', 'An admin needed a support walkthrough to complete setup.', 'An admin requested an example configuration after stopping setup.'] },
  { title: 'Bulk exports', count: 16, accounts: 5, priority: 'P3', confidence: 'Medium', impact: 'Users reported exporting views one at a time', reports: ['A user requested a way to export multiple views at once.', 'A user described exporting saved views separately.', 'Sales recorded a request for batch export during a demo.'] },
  { title: 'Usage totals disagree', count: 12, accounts: 4, priority: 'Withheld', confidence: 'Low', impact: 'NEEDS CLARIFICATION · totals differ, billing impact unknown', reports: ['Two usage views display different totals for an apparently similar period.', 'A report claims the date ranges match, but no timestamps are attached.', 'A separate report suggests the views use different time zones.'] },
] as const;

const categories = ['Bug', 'Customer feedback', 'Sales', 'Support', 'Marketing'] as const;

let sequence = 0;
export const tickets = groups.flatMap((group, theme) =>
  Array.from({ length: group.count }, (_, index) => {
    const number = ++sequence;
    const origin = categories[(index + theme) % categories.length];
    const account = index < group.accounts || origin === 'Bug' || origin === 'Customer feedback'
      ? 'ACCT-' + String(theme * 5 + index % group.accounts + 1).padStart(2, '0')
      : null;
    return {
      id: 'DEMO-' + (100 + number),
      source: number % 5 === 0 ? 'Slack' : number % 5 === 1 ? 'Notion' : 'Jira',
      reference: number % 5 === 0 ? 'SLACK-DEMO-' + number : number % 5 === 1 ? 'NOTION-DEMO-' + number : 'DEMO-' + (100 + number),
      theme,
      origin,
      account,
      description: group.reports[index % group.reports.length],
    };
  })
);
