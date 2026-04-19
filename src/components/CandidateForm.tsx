import React, { useState } from 'react'
import { Candidate, CandidateType, FACTOR_LABELS, OSINTProfile } from '../types'

interface Props {
  onAdd: (c: Candidate) => void
  existingCount: number
  defaultConstituency?: string
}

const emptyScores = () => ({
  incumbencyEffect: 5,
  partyStrength: 5,
  pastWork: 5,
  personalBase: 5,
  religiousCasteBase: 5,
  digitalSentiment: 5,
})

const emptyNotes = () => ({
  incumbencyEffect: '',
  partyStrength: '',
  pastWork: '',
  personalBase: '',
  religiousCasteBase: '',
  digitalSentiment: '',
})

const emptyOsint = (): OSINTProfile => ({
  legislativeRecord: '',
  fundUtilization: '',
  socialMediaFollowers: 0,
  recentNewsHeadline: '',
  victoryMargins: '',
  localInfluence: '',
})

export default function CandidateForm({ onAdd, existingCount, defaultConstituency = '' }: Props) {
  const [name, setName] = useState('')
  const [party, setParty] = useState('')
  const [type, setType] = useState<CandidateType>('Challenger')
  const [constituency, setConstituency] = useState(defaultConstituency)
  const [scores, setScores] = useState(emptyScores())
  const [notes, setNotes] = useState(emptyNotes())
  const [osint, setOsint] = useState<OSINTProfile>(emptyOsint())
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'scores' | 'osint'>('scores')

  const factors = Object.keys(FACTOR_LABELS) as (keyof typeof FACTOR_LABELS)[]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !party.trim()) return
    onAdd({
      id: crypto.randomUUID(),
      name: name.trim(),
      party: party.trim(),
      type,
      constituency: constituency.trim(),
      osint,
      scores,
      notes,
    })
    setName(''); setParty(''); setType('Challenger')
    setConstituency(defaultConstituency)
    setScores(emptyScores()); setNotes(emptyNotes()); setOsint(emptyOsint())
    setOpen(false)
  }

  if (existingCount >= 4) return (
    <p style={{ color: '#94a3b8', textAlign: 'center', padding: '1rem' }}>
      Maximum 4 candidates reached.
    </p>
  )

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      {!open ? (
        <button className="btn-primary" onClick={() => setOpen(true)}>
          + Add Candidate
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="card">
          <h3 style={{ marginBottom: '1rem', color: '#38bdf8' }}>New Candidate</h3>

          <div className="form-grid">
            <label>
              Name *
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required />
            </label>
            <label>
              Party *
              <input value={party} onChange={e => setParty(e.target.value)} placeholder="Party name" required />
            </label>
            <label>
              Type
              <select value={type} onChange={e => setType(e.target.value as CandidateType)}>
                <option>Incumbent</option>
                <option>Challenger</option>
                <option>Independent</option>
              </select>
            </label>
            <label>
              Constituency
              <input value={constituency} onChange={e => setConstituency(e.target.value)} placeholder="e.g. Varanasi" />
            </label>
          </div>

          {/* Sub-tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', margin: '1.2rem 0 0.8rem', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' }}>
            <button type="button"
              style={{ background: activeTab === 'scores' ? '#0369a1' : 'none', border: 'none', color: activeTab === 'scores' ? '#fff' : '#64748b', padding: '0.3rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
              onClick={() => setActiveTab('scores')}>Factor Scores</button>
            <button type="button"
              style={{ background: activeTab === 'osint' ? '#0369a1' : 'none', border: 'none', color: activeTab === 'osint' ? '#fff' : '#64748b', padding: '0.3rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
              onClick={() => setActiveTab('osint')}>OSINT Profile</button>
          </div>

          {activeTab === 'scores' && (
            <div className="scores-grid">
              {factors.map(f => (
                <div key={f} className="score-row">
                  <div className="score-label">
                    <span>{FACTOR_LABELS[f]}</span>
                    <span className="score-value">{scores[f]}</span>
                  </div>
                  <input
                    type="range" min={0} max={10} step={1}
                    value={scores[f]}
                    onChange={e => setScores(s => ({ ...s, [f]: +e.target.value }))}
                  />
                  <input
                    type="text"
                    placeholder="Notes / OSINT context"
                    value={notes[f]}
                    onChange={e => setNotes(n => ({ ...n, [f]: e.target.value }))}
                    className="note-input"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'osint' && (
            <div className="form-grid">
              <label>
                Legislative Record
                <input value={osint.legislativeRecord} onChange={e => setOsint(o => ({ ...o, legislativeRecord: e.target.value }))} placeholder="e.g. Passed 3 bills, 80% attendance" />
              </label>
              <label>
                Fund Utilization (MPLAD)
                <input value={osint.fundUtilization} onChange={e => setOsint(o => ({ ...o, fundUtilization: e.target.value }))} placeholder="e.g. ₹12Cr, 70% utilized" />
              </label>
              <label>
                Social Media Followers
                <input type="number" value={osint.socialMediaFollowers || ''} onChange={e => setOsint(o => ({ ...o, socialMediaFollowers: +e.target.value }))} placeholder="e.g. 250000" />
              </label>
              <label>
                Recent News Headline
                <input value={osint.recentNewsHeadline} onChange={e => setOsint(o => ({ ...o, recentNewsHeadline: e.target.value }))} placeholder="Latest OSINT headline" />
              </label>
              <label>
                Victory Margins (History)
                <input value={osint.victoryMargins} onChange={e => setOsint(o => ({ ...o, victoryMargins: e.target.value }))} placeholder="e.g. Won 2019 by 45,000 votes" />
              </label>
              <label>
                Local Influence
                <input value={osint.localInfluence} onChange={e => setOsint(o => ({ ...o, localInfluence: e.target.value }))} placeholder="e.g. Strong in rural belt" />
              </label>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.2rem' }}>
            <button type="submit" className="btn-primary">Add Candidate</button>
            <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  )
}
