import { Candidate, PoWResult, FACTOR_LABELS, Weights } from '../types'

// ── CSV Export ──────────────────────────────────────────────────────────────
export function exportCSV(candidates: Candidate[], results: PoWResult[], weights: Weights) {
  const headers = [
    'Rank', 'Candidate', 'Party', 'Type', 'Constituency',
    'PoW (%)', 'PoW with Swing (%)', 'Weighted Score',
    ...Object.values(FACTOR_LABELS),
    'Legislative Record', 'Fund Utilization', 'Social Media Followers',
    'Victory Margins', 'Local Influence', 'Recent News',
    'Strategic Gaps', 'Strengths',
  ]

  const rows = results.map(r => {
    const c = candidates.find(x => x.id === r.candidateId)!
    return [
      r.rank, c.name, c.party, c.type, c.constituency,
      r.pow, r.powWithSwing, r.weightedScore,
      c.scores.incumbencyEffect, c.scores.partyStrength, c.scores.pastWork,
      c.scores.personalBase, c.scores.religiousCasteBase, c.scores.digitalSentiment,
      `"${c.osint.legislativeRecord}"`, `"${c.osint.fundUtilization}"`,
      c.osint.socialMediaFollowers,
      `"${c.osint.victoryMargins}"`, `"${c.osint.localInfluence}"`,
      `"${c.osint.recentNewsHeadline}"`,
      `"${r.strategicGaps.join('; ')}"`,
      `"${r.strengths.join('; ')}"`,
    ]
  })

  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  downloadFile(csv, 'electoral-analysis.csv', 'text/csv')
}

// ── HTML/Print Export (acts as PDF via browser print) ───────────────────────
export function exportPDF(candidates: Candidate[], results: PoWResult[], constituency: string) {
  const date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })

  const factorKeys = Object.keys(FACTOR_LABELS) as (keyof typeof FACTOR_LABELS)[]

  const scoreColor = (s: number) => s >= 7 ? '#16a34a' : s >= 4 ? '#ca8a04' : '#dc2626'

  const matrixRows = factorKeys.map(f => `
    <tr>
      <td style="font-weight:600;padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc">${FACTOR_LABELS[f]}</td>
      ${candidates.map(c => `
        <td style="text-align:center;padding:8px 12px;border:1px solid #e2e8f0">
          <span style="color:${scoreColor(c.scores[f])};font-weight:700;font-size:1.1rem">${c.scores[f]}/10</span>
          ${c.notes[f] ? `<br><small style="color:#64748b">${c.notes[f]}</small>` : ''}
        </td>`).join('')}
    </tr>`).join('')

  const powCards = results.map(r => {
    const c = candidates.find(x => x.id === r.candidateId)!
    return `
    <div style="border:2px solid #3b82f6;border-radius:12px;padding:16px;min-width:160px;text-align:center">
      <div style="font-size:2rem">${['🥇','🥈','🥉','4️⃣'][r.rank-1]}</div>
      <div style="font-weight:700;font-size:1rem;margin:4px 0">${r.candidateName}</div>
      <div style="font-size:1.8rem;font-weight:800;color:#2563eb">${r.pow}%</div>
      <div style="font-size:0.8rem;color:#64748b">Score: ${r.weightedScore}/10</div>
      ${r.strategicGaps.length ? `<div style="margin-top:8px;font-size:0.75rem;color:#b45309;background:#fef3c7;padding:6px;border-radius:6px">⚠ ${r.strategicGaps.join('<br>')}</div>` : ''}
      ${r.strengths.length ? `<div style="margin-top:6px;font-size:0.75rem;color:#15803d;background:#dcfce7;padding:6px;border-radius:6px">✓ ${r.strengths.join('<br>')}</div>` : ''}
    </div>`
  }).join('')

  const osintRows = candidates.map(c => `
    <tr>
      <td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600">${c.name}</td>
      <td style="padding:8px 12px;border:1px solid #e2e8f0">${c.osint.legislativeRecord || '—'}</td>
      <td style="padding:8px 12px;border:1px solid #e2e8f0">${c.osint.fundUtilization || '—'}</td>
      <td style="padding:8px 12px;border:1px solid #e2e8f0">${c.osint.socialMediaFollowers ? c.osint.socialMediaFollowers.toLocaleString() : '—'}</td>
      <td style="padding:8px 12px;border:1px solid #e2e8f0">${c.osint.victoryMargins || '—'}</td>
      <td style="padding:8px 12px;border:1px solid #e2e8f0">${c.osint.localInfluence || '—'}</td>
    </tr>`).join('')

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Electoral Analysis Report — ${constituency}</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; color: #1e293b; padding: 32px; max-width: 1100px; margin: 0 auto; }
    h1 { color: #1e40af; } h2 { color: #1d4ed8; border-bottom: 2px solid #bfdbfe; padding-bottom: 6px; margin-top: 32px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.9rem; }
    th { background: #1e40af; color: white; padding: 10px 12px; text-align: left; }
    @media print { body { padding: 16px; } }
  </style>
</head>
<body>
  <h1>🗳 Predictive Electoral Analytics Report</h1>
  <p style="color:#64748b">Constituency: <strong>${constituency || 'N/A'}</strong> &nbsp;|&nbsp; Generated: ${date}</p>

  <h2>Probability of Win (PoW)</h2>
  <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:12px">${powCards}</div>

  <h2>Candidate Comparison Matrix</h2>
  <table>
    <thead><tr>
      <th>Matrix Factor</th>
      ${candidates.map(c => `<th>${c.name}<br><small>${c.party} · ${c.type}</small></th>`).join('')}
    </tr></thead>
    <tbody>${matrixRows}</tbody>
  </table>

  <h2>OSINT Candidate Profiles</h2>
  <table>
    <thead><tr>
      <th>Candidate</th><th>Legislative Record</th><th>Fund Utilization</th>
      <th>Social Media</th><th>Victory Margins</th><th>Local Influence</th>
    </tr></thead>
    <tbody>${osintRows}</tbody>
  </table>

  <p style="margin-top:40px;font-size:0.75rem;color:#94a3b8;text-align:center">
    Generated by Electoral Analytics — Predictive Political Strategy Matrix
  </p>
</body>
</html>`

  const win = window.open('', '_blank')
  if (win) {
    win.document.write(html)
    win.document.close()
    setTimeout(() => win.print(), 500)
  }
}

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}
