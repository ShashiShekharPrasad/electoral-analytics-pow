import React from 'react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, Cell
} from 'recharts'
import { Candidate, Weights, FACTOR_LABELS } from '../types'
import { computePoW, getTurnoutScenarios } from '../engine'
import { exportCSV, exportPDF } from '../utils/exportUtils'

interface Props {
  candidates: Candidate[]
  weights: Weights
  swingPercent: number
  onSwingChange: (v: number) => void
  constituency: string
}

const COLORS = ['#38bdf8', '#4ade80', '#f59e0b', '#f87171']
const MEDAL = ['🥇', '🥈', '🥉', '4️⃣']

export default function PoWDashboard({ candidates, weights, swingPercent, onSwingChange, constituency }: Props) {
  if (candidates.length === 0) return (
    <div className="card" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
      Add candidates in the Matrix tab to see the dashboard.
    </div>
  )

  const results = computePoW(candidates, weights, swingPercent)
  const scenarios = getTurnoutScenarios(candidates, weights, swingPercent)
  const factors = Object.keys(FACTOR_LABELS) as (keyof typeof FACTOR_LABELS)[]

  const radarData = factors.map(f => {
    const entry: Record<string, string | number> = { factor: FACTOR_LABELS[f] }
    candidates.forEach(c => { entry[c.name] = c.scores[f] })
    return entry
  })

  const powData = results.map((r, i) => ({
    name: r.candidateName,
    'Base PoW': r.pow,
    'With Swing': r.powWithSwing,
    fill: COLORS[i % COLORS.length],
  }))

  const scenarioData = scenarios.map(s => {
    const entry: Record<string, string | number> = { scenario: s.scenario }
    s.results.forEach(r => { entry[r.candidateName] = r.pow })
    return entry
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Export Bar */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ color: '#38bdf8', marginBottom: '0.2rem' }}>📤 Export Report</h3>
          <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Download full analysis as CSV or print as PDF</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => exportCSV(candidates, results, weights)}>
            ⬇ Export CSV
          </button>
          <button className="btn-primary" onClick={() => exportPDF(candidates, results, constituency)}>
            🖨 Print / PDF
          </button>
        </div>
      </div>

      {/* Swing Voter Slider */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <h3 style={{ color: '#38bdf8' }}>🔄 Swing Voter Modeling</h3>
          <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: '1.1rem' }}>{swingPercent}% undecided</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.75rem' }}>
          Swing voters tend to favor the candidate with the highest digital sentiment score.
        </p>
        <input
          type="range" min={0} max={40} step={1}
          value={swingPercent}
          onChange={e => onSwingChange(+e.target.value)}
          style={{ width: '100%', accentColor: '#f59e0b' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#475569', marginTop: '0.25rem' }}>
          <span>0% (No swing)</span><span>20% (Moderate)</span><span>40% (High volatility)</span>
        </div>
      </div>

      {/* PoW Cards */}
      <div className="card">
        <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>Probability of Win (PoW)</h3>
        <div className="pow-cards">
          {results.map((r, i) => (
            <div key={r.candidateId} className="pow-card" style={{ borderColor: COLORS[i % COLORS.length] }}>
              <div className="pow-medal">{MEDAL[i]}</div>
              <div className="pow-name">{r.candidateName}</div>
              <div className="pow-percent" style={{ color: COLORS[i % COLORS.length] }}>{r.pow}%</div>
              {swingPercent > 0 && (
                <div style={{ fontSize: '0.82rem', color: '#f59e0b' }}>
                  With swing: <strong>{r.powWithSwing}%</strong>
                </div>
              )}
              <div className="pow-score">Weighted Score: {r.weightedScore}/10</div>
              {r.strengths.length > 0 && (
                <div className="pow-strengths">
                  <strong>✓ Strengths:</strong>
                  <ul>{r.strengths.map((g, j) => <li key={j}>{g}</li>)}</ul>
                </div>
              )}
              {r.strategicGaps.length > 0 && (
                <div className="pow-gaps">
                  <strong>⚠ Strategic Gaps:</strong>
                  <ul>{r.strategicGaps.map((g, j) => <li key={j}>{g}</li>)}</ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* PoW Bar Chart */}
      <div className="card">
        <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>PoW Comparison {swingPercent > 0 ? '(Base vs Swing-Adjusted)' : ''}</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={powData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} unit="%" />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} labelStyle={{ color: '#e2e8f0' }} />
            <Legend wrapperStyle={{ color: '#e2e8f0' }} />
            <Bar dataKey="Base PoW" radius={[6, 6, 0, 0]}>
              {powData.map((entry, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
            {swingPercent > 0 && (
              <Bar dataKey="With Swing" radius={[6, 6, 0, 0]} fill="#f59e0b" opacity={0.7} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Radar Chart */}
      <div className="card">
        <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>Multi-Factor Radar</h3>
        <ResponsiveContainer width="100%" height={340}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="factor" stroke="#94a3b8" tick={{ fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="#475569" tick={{ fontSize: 10 }} />
            {candidates.map((c, i) => (
              <Radar key={c.id} name={c.name} dataKey={c.name}
                stroke={COLORS[i % COLORS.length]} fill={COLORS[i % COLORS.length]} fillOpacity={0.15} />
            ))}
            <Legend wrapperStyle={{ color: '#e2e8f0' }} />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Turnout Scenarios */}
      <div className="card">
        <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>Turnout Scenario Analysis</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={scenarioData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <XAxis dataKey="scenario" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} unit="%" />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} labelStyle={{ color: '#e2e8f0' }} />
            <Legend wrapperStyle={{ color: '#e2e8f0' }} />
            {candidates.map((c, i) => (
              <Bar key={c.id} dataKey={c.name} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
        <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.5rem' }}>
          Low Turnout → incumbency & personal base dominate. High Turnout → party strength & digital sentiment dominate.
        </p>
      </div>

      {/* OSINT Profiles Table */}
      <div className="card" style={{ overflowX: 'auto' }}>
        <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>📋 OSINT Candidate Profiles</h3>
        <table className="matrix-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Legislative Record</th>
              <th>Fund Utilization</th>
              <th>Social Media</th>
              <th>Victory Margins</th>
              <th>Local Influence</th>
              <th>Recent News</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map(c => (
              <tr key={c.id}>
                <td className="factor-cell">{c.name}<br /><span style={{ fontSize: '0.75rem', color: '#64748b' }}>{c.party}</span></td>
                <td>{c.osint.legislativeRecord || <span style={{ color: '#475569' }}>—</span>}</td>
                <td>{c.osint.fundUtilization || <span style={{ color: '#475569' }}>—</span>}</td>
                <td>{c.osint.socialMediaFollowers ? c.osint.socialMediaFollowers.toLocaleString() : <span style={{ color: '#475569' }}>—</span>}</td>
                <td>{c.osint.victoryMargins || <span style={{ color: '#475569' }}>—</span>}</td>
                <td>{c.osint.localInfluence || <span style={{ color: '#475569' }}>—</span>}</td>
                <td>{c.osint.recentNewsHeadline || <span style={{ color: '#475569' }}>—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}
