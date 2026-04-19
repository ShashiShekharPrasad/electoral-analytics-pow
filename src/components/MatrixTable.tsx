import React from 'react'
import { Candidate, FACTOR_LABELS } from '../types'

interface Props {
  candidates: Candidate[]
  onRemove: (id: string) => void
}

const scoreColor = (s: number) => {
  if (s >= 7) return '#4ade80'
  if (s >= 4) return '#facc15'
  return '#f87171'
}

const TYPE_BADGE: Record<string, string> = {
  Incumbent: '#7c3aed',
  Challenger: '#0369a1',
  Independent: '#065f46',
}

export default function MatrixTable({ candidates, onRemove }: Props) {
  if (candidates.length === 0) return (
    <div className="card" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
      No candidates added yet. Use "Add Candidate" to begin.
    </div>
  )

  const factors = Object.keys(FACTOR_LABELS) as (keyof typeof FACTOR_LABELS)[]

  return (
    <div className="card" style={{ overflowX: 'auto' }}>
      <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>Candidate Comparison Matrix</h3>
      <table className="matrix-table">
        <thead>
          <tr>
            <th>Matrix Factor</th>
            {candidates.map(c => (
              <th key={c.id}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', alignItems: 'center' }}>
                  <span>{c.name}</span>
                  <span style={{
                    background: TYPE_BADGE[c.type] || '#334155',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                  }}>{c.type}</span>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{c.party}</span>
                  <button
                    onClick={() => onRemove(c.id)}
                    style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.75rem' }}>
                    ✕ Remove
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {factors.map(f => (
            <tr key={f}>
              <td className="factor-cell">{FACTOR_LABELS[f]}</td>
              {candidates.map(c => (
                <td key={c.id} style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem' }}>
                    <span style={{
                      color: scoreColor(c.scores[f]),
                      fontWeight: 700,
                      fontSize: '1.1rem',
                    }}>{c.scores[f]}/10</span>
                    {c.notes[f] && (
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8', maxWidth: '120px', textAlign: 'center' }}>
                        {c.notes[f]}
                      </span>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
