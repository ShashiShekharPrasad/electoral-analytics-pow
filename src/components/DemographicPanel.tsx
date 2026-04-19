import React from 'react'
import { ConstituencyData, DEMO_CONSTITUENCIES } from '../types'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface Props {
  constituency: ConstituencyData | null
  onSelect: (c: ConstituencyData) => void
}

const REL_COLORS = ['#f59e0b', '#4ade80', '#38bdf8', '#a78bfa']
const CASTE_COLORS = ['#f87171', '#fb923c', '#facc15', '#4ade80']

export default function DemographicPanel({ constituency, onSelect }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const found = DEMO_CONSTITUENCIES.find(c => c.name === e.target.value)
    if (found) onSelect(found)
  }

  const religionData = constituency ? [
    { name: 'Hindu', value: constituency.demographics.hinduPercent },
    { name: 'Muslim', value: constituency.demographics.muslimPercent },
    { name: 'Christian', value: constituency.demographics.christianPercent },
    { name: 'Other', value: constituency.demographics.otherReligionPercent },
  ] : []

  const casteData = constituency ? [
    { name: 'SC', value: constituency.demographics.scPercent },
    { name: 'ST', value: constituency.demographics.stPercent },
    { name: 'OBC', value: constituency.demographics.obcPercent },
    { name: 'General', value: constituency.demographics.generalPercent },
  ] : []

  return (
    <div className="card">
      <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>📍 Constituency Demographics</h3>

      <label style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Select Constituency</span>
        <select onChange={handleChange} value={constituency?.name || ''}>
          <option value="">-- Select --</option>
          {DEMO_CONSTITUENCIES.map(c => (
            <option key={c.name} value={c.name}>{c.name}, {c.state}</option>
          ))}
        </select>
      </label>

      {constituency && (
        <>
          <div className="demo-stats">
            <div className="demo-stat">
              <span className="demo-stat-label">Avg Turnout</span>
              <span className="demo-stat-value">{constituency.demographics.avgVoterTurnout}%</span>
            </div>
            <div className="demo-stat">
              <span className="demo-stat-label">Literacy</span>
              <span className="demo-stat-value">{constituency.demographics.literacyRate}%</span>
            </div>
            <div className="demo-stat">
              <span className="demo-stat-label">Urban</span>
              <span className="demo-stat-value">{constituency.demographics.urbanPercent}%</span>
            </div>
            <div className="demo-stat">
              <span className="demo-stat-label">Last Margin</span>
              <span className="demo-stat-value">{constituency.lastMargin.toLocaleString()}</span>
            </div>
          </div>

          <div className="demo-hist">
            <span>🏆 Last Winner: <strong>{constituency.historicalWinner}</strong> ({constituency.historicalParty})</span>
          </div>

          <div className="demo-charts">
            <div>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.3rem', textAlign: 'center' }}>Religious Base</p>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={religionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label={({ name, value }) => `${name} ${value}%`} labelLine={false}>
                    {religionData.map((_, i) => <Cell key={i} fill={REL_COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.3rem', textAlign: 'center' }}>Caste Base</p>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={casteData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label={({ name, value }) => `${name} ${value}%`} labelLine={false}>
                    {casteData.map((_, i) => <Cell key={i} fill={CASTE_COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
