import { useState } from 'react';
import { groups, tickets } from './sampleTickets';
const findings = groups.map((group, index) => {
  const sources = tickets.filter(ticket => ticket.theme === index);
  return {
    ...group,
    sources,
    accounts: new Set(sources.flatMap(ticket => ticket.account ? [ticket.account] : [])).size
  };
});
const actions = findings.slice(0, 3);
const citations = findings.map(({
  sources
}) => sources.slice(0, 2).map(ticket => ticket.reference).join(', '));
const ranges = findings.map(({
  sources
}) => sources[0].id + '–' + sources[sources.length - 1].id);
const summaries = ['Scheduled ingestion failures warrant immediate PM review', 'Stale dashboards warrant a queue-lag investigation', 'SSO setup reports suggest testing the setup guidance'];
const risk = 'Suspected P0: failed scheduled ingestion could block downstream work. The PM should review telemetry and incident criteria immediately with Platform Engineering.';
const gap = 'NEEDS CLARIFICATION: usage reports lack comparable time windows. Confirm timestamps and time zones before proposing priority.';
const decision = 'PM decision: activate incident response if telemetry confirms ongoing ingestion failures and material scope. Check this first because scheduled jobs failed.';
const headers = ['Proposed priority', 'Customer problem', 'Supporting references', 'Verified sample impact', 'Confidence'];
const rows = findings.map((finding, i) => [finding.priority, finding.title, citations[i], finding.impact + ' · ' + finding.sources.length + ' tickets / ' + finding.accounts + ' distinct accounts (' + ranges[i] + ')', finding.confidence]);
const actionText = actions.map((action, i) => {
  if (!('actions' in action)) return '';
  return action.actions + ' for ' + action.title + ' → ' + ['confirm outage scope', 'establish the source of stale data', 'identify setup changes to test'][i] + '. Suggested team: ' + action.team + '. PM: ' + action.approval + '.';
});
const sections = ['Executive Summary', 'Prioritized Customer Insights', 'Critical Risks & Escalations', 'Recommended Product Actions', 'Evidence Gaps & Decisions Needed'];
const markdown = ['# Juno PM · Internal demo brief', 'Synthetic fixture snapshot. Proposed priorities require human PM approval.', '## 1. ' + sections[0], ...summaries.map((line, i) => '- ' + line + ' [' + citations[i] + '].'), '## 2. ' + sections[1], '| ' + headers.join(' | ') + ' |', '| ' + headers.map(() => '---').join(' | ') + ' |', ...rows.map(row => '| ' + row.join(' | ') + ' |'), '## 3. ' + sections[2], risk + ' [' + citations[0] + ']', '## 4. ' + sections[3], ...actionText.map((line, i) => '- ' + line + ' [' + citations[i] + ']'), '## 5. ' + sections[4], gap + ' [' + citations[4] + ']\n\n' + decision + ' [' + citations[0] + ']'].join('\n\n').replace(/\|\n\n\|/g, '|\n|');
const priorityColors = [
  'bg-rose-100 text-rose-900',
  'bg-orange-100 text-orange-900',
  'bg-indigo-100 text-indigo-900',
  'bg-sky-100 text-sky-900',
  'bg-amber-100 text-amber-900',
];
const sourceColors = {
  Jira: 'bg-blue-100 text-blue-900',
  Slack: 'bg-violet-100 text-violet-900',
  Notion: 'bg-teal-100 text-teal-900',
};
const badge = 'inline-block rounded-full px-2.5 py-1 font-semibold whitespace-nowrap';
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600';

export function JunoPMCustomerSignalIntelligence() {
  const [theme, setTheme] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [raw, setRaw] = useState(false);
  const matching = tickets.filter(ticket => (theme === '' || ticket.theme === Number(theme)) && [ticket.id, ticket.reference, ticket.origin, ticket.account, ticket.description].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const accounts = new Set(tickets.flatMap(ticket => ticket.account ? [ticket.account] : [])).size;
  const panel = 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5';
  const heading = 'mb-3 text-base font-semibold tracking-tight text-slate-950';
  function evidence(index: number, label = citations[index]) {
    return <a className={'rounded-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-950 '+ focus} href="#evidence" onClick={() => {
      setTheme(String(index));
      setQuery('');
    }}>{label}</a>;
  }
  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(markdown);
      setStatus('Markdown copied.');
    } catch {
      setRaw(true);
      setStatus('Select and copy the Markdown below.');
    }
  }
  return <div className="min-h-screen bg-indigo-50/50 text-sm text-slate-900">
    <header className="bg-indigo-950 px-5 py-3 text-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1"><strong className="text-base">Juno PM</strong><span className="text-indigo-200">RocketShip / Signal intelligence</span></div></header>
    <main className="mx-auto max-w-6xl space-y-4 px-4 py-6">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-indigo-100 bg-linear-to-r from-indigo-100 via-violet-50 to-white p-5">
        <div><h1 className="text-2xl font-bold tracking-tight text-indigo-950">Customer Signal Intelligence</h1><p className="mt-1 text-slate-600">Fixed snapshot of synthetic tickets. Internal brief · PM approval required.</p></div>
        <div className="flex flex-wrap gap-2"><button className={'rounded-lg border border-indigo-200 bg-white px-3 py-2 font-semibold text-indigo-800 hover:bg-indigo-50 '+ focus} onClick={() => setRaw(!raw)} aria-expanded={raw}>View Markdown</button><button className={'rounded-lg bg-indigo-700 px-3 py-2 font-semibold text-white hover:bg-indigo-800 '+ focus} onClick={copyBrief}>Copy Markdown brief</button></div>
      </div>
      {status && <p role="status">{status}</p>}
      {raw && <textarea aria-label="Markdown brief" readOnly value={markdown} rows={14} className="w-full rounded border bg-white p-3 font-mono text-xs" />}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { value: tickets.length, label: 'Tickets', tone: 'border-blue-200 bg-blue-50 text-blue-950 hover:bg-blue-100' },
          { value: findings.length, label: 'Themes', tone: 'border-violet-200 bg-violet-50 text-violet-950 hover:bg-violet-100' },
          { value: 1, label: 'Suspected P0', tone: 'border-rose-200 bg-rose-50 text-rose-950 hover:bg-rose-100' },
          { value: accounts, label: 'Distinct accounts', tone: 'border-teal-200 bg-teal-50 text-teal-950 hover:bg-teal-100' },
        ].map(({ value, label, tone }) => <a key={label} href="#evidence" onClick={() => {
          setQuery('');
          setTheme(label === 'Suspected P0' ? '0' : '');
        }} className={'rounded-xl border p-4 transition-colors ' + tone + ' ' + focus}>
          <span className="block text-xs font-medium">{label}</span>
          <strong className="mt-1 block text-2xl tabular-nums">{value}</strong>
        </a>)}
      </div>
      <section className={panel}><h2 className={heading}>1. {sections[0]}</h2><ul className="ml-4 list-disc space-y-1">
        {summaries.map((line, i) => <li key={line}>{line}. {evidence(i)}</li>)}
      </ul></section>
      <section className={panel}><h2 className={heading}>2. {sections[1]}</h2>
        <div className="overflow-auto"><table className="w-full border-collapse text-left text-xs">
          <thead className="bg-indigo-50 text-indigo-950"><tr>{headers.map(header => <th key={header} scope="col" className="p-2">{header}</th>)}</tr></thead>
          <tbody>{rows.map((row, i) => <tr key={row[1]} className="border-b border-slate-100 even:bg-slate-50/70 hover:bg-indigo-50/80">
            {row.map((cell, j) => <td key={headers[j]} className="p-2 align-top">{j === 0 ? <span className={badge + ' ' + priorityColors[i]}>{cell}</span> : j === 2 ? evidence(i) : j === 3 ? <>{findings[i].impact} · {findings[i].sources.length} tickets / {findings[i].accounts} distinct accounts ({evidence(i, ranges[i])})</> : cell}</td>)}
          </tr>)}</tbody>
        </table></div>
      </section>
      <section className={panel + ' border-l-4 border-l-rose-500'}><h2 className={heading}>3. {sections[2]}</h2><p>{risk} {evidence(0)}</p></section>
      <section className={panel}><h2 className={heading}>4. {sections[3]}</h2><ol className="ml-4 list-decimal space-y-1">{actionText.map((line, i) => <li key={line}>{line} {evidence(i)}</li>)}</ol></section>
      <section className={panel + ' border-l-4 border-l-amber-500'}><h2 className={heading}>5. {sections[4]}</h2><p>{gap} {evidence(4)}</p><p className="mt-3 rounded-lg bg-indigo-50 p-3 font-semibold text-indigo-950">{decision} {evidence(0)}</p></section>
      <section className={panel} id="evidence"><h2 className={heading}>Sample ticket database</h2>
        <div className="mb-3 flex flex-wrap gap-2">
          <label>Theme <select className={'rounded-lg border border-slate-300 bg-white p-2 ' + focus} value={theme} onChange={event => setTheme(event.target.value)}><option value="">All themes</option>{groups.map((group, i) => <option value={i} key={group.title}>{group.title}</option>)}</select></label>
          <label>Search <input className={'rounded-lg border border-slate-300 bg-white p-2 ' + focus} placeholder="ID, stakeholder, account…" value={query} onChange={event => setQuery(event.target.value)} /></label>
        </div>
        <p className="mb-2 text-slate-600" aria-live="polite">{matching.length} of {tickets.length} tickets · All references resolve to the fixture below.</p>
        <div className="max-h-96 overflow-auto"><table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-indigo-100 text-indigo-950"><tr>{['Ticket / evidence reference', 'Origin', 'Account', 'Evidence excerpt'].map(label => <th key={label} scope="col" className="p-2">{label}</th>)}</tr></thead>
          <tbody>{matching.map(ticket => <tr key={ticket.id} className="border-b border-slate-100 even:bg-slate-50/70 hover:bg-indigo-50/80"><td className="p-2 whitespace-nowrap">{ticket.id}<br /><span className={badge + ' mt-1 ' + sourceColors[ticket.source]}>{ticket.source}</span> <span className="text-slate-600">{ticket.reference}</span></td><td className="p-2">{ticket.origin}</td><td className="p-2">{ticket.account ?? 'Unspecified'}</td><td className="p-2">{ticket.description}</td></tr>)}</tbody>
        </table></div>
      </section>
    </main>
  </div>;
}