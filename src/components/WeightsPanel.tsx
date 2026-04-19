import React from 'react'
import { Weights, FACTOR_LABELS, DEFAULT_WEIGHTS } from '../types'

interface Props {
  weights: Weights
  onChange: (w: Weights) => void
}

export default function WeightsPanel({ weights, onChange }: Props) {
  const factors = Object.keys(FACTOR_LABELS) as (keyof Weights)[]
  const total = Object.values(weights).reduce((a, b) => a + b, 0)

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ color: '#38bdf8' }}>Factor Weights</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ color: total === 100 ? '#4ade80' : '#f87171', fontSize: '0.85rem' }}>
            Total: {total}% {total !== 100 && '(should be 100)'}
          </span>
          <button className="btn-secondary" style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}
            onClick={() => onChange(DEFAULT_WEIGHTS)}>Reset</button>
        </div>
      </div>
      {factors.map(f => (
        <div key={f} className="score-row">
          <div className="score-label">
            <span>{FACTOR_LABELS[f]}</span>
            <span className="score-value">{weights[f]}%</span>
          </div>
          <input
            type="range" min={0} max={50} step={1}
            value={weights[f]}
            onChange={e => onChange({ ...weights, [f]: +e.target.value })}
          />
        </div>
      ))}
    </div>
  )
}
