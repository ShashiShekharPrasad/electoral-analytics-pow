import React, { useState } from 'react'
import { Candidate, Weights, DEFAULT_WEIGHTS, ConstituencyData, OSINTProfile, DEMO_CONSTITUENCIES } from './types'
import CandidateForm from './components/CandidateForm'
import MatrixTable from './components/MatrixTable'
import WeightsPanel from './components/WeightsPanel'
import PoWDashboard from './components/PoWDashboard'
import DemographicPanel from './components/DemographicPanel'
import './App.css'

const EMPTY_OSINT: OSINTProfile = {
  legislativeRecord: '', fundUtilization: '', socialMediaFollowers: 0,
  recentNewsHeadline: '', victoryMargins: '', localInfluence: '',
}

const DEMO_CANDIDATES: Candidate[] = [
  {
    id: '1', name: 'Candidate A', party: 'National Party', type: 'Incumbent', constituency: 'Varanasi',
    osint: { legislativeRecord: 'Passed 3 bills, 80% attendance', fundUtilization: '₹12Cr MPLAD, 70% utilized', socialMediaFollowers: 850000, recentNewsHeadline: 'Inaugurated highway project', victoryMargins: 'Won 2019 by 4.8L votes', localInfluence: 'Strong urban base' },
    scores: { incumbencyEffect: 4, partyStrength: 8, pastWork: 7, personalBase: 6, religiousCasteBase: 5, digitalSentiment: 4 },
    notes: { incumbencyEffect: 'Anti-incumbency risk', partyStrength: 'Strong national presence', pastWork: 'Verified dev projects', personalBase: 'Traditional loyalists', religiousCasteBase: 'Split support', digitalSentiment: 'Neutral/Negative' },
  },
  {
    id: '2', name: 'Candidate B', party: 'Regional Front', type: 'Challenger', constituency: 'Varanasi',
    osint: { legislativeRecord: 'Former MLA, 3 terms', fundUtilization: 'N/A (not MP)', socialMediaFollowers: 420000, recentNewsHeadline: 'Rally draws 50,000 crowd', victoryMargins: 'Won state seat 2022 by 22K', localInfluence: 'Youth & urban appeal' },
    scores: { incumbencyEffect: 5, partyStrength: 7, pastWork: 8, personalBase: 7, religiousCasteBase: 8, digitalSentiment: 9 },
    notes: { incumbencyEffect: 'N/A', partyStrength: 'Regional powerhouse', pastWork: 'High social activism', personalBase: 'Youth/Urban appeal', religiousCasteBase: 'Solidified block', digitalSentiment: 'Highly positive' },
  },
  {
    id: '3', name: 'Candidate C', party: 'Independent', type: 'Independent', constituency: 'Varanasi',
    osint: { legislativeRecord: 'No prior legislative role', fundUtilization: 'N/A', socialMediaFollowers: 12000, recentNewsHeadline: 'Filed nomination', victoryMargins: 'First election', localInfluence: 'Hyper-local community' },
    scores: { incumbencyEffect: 5, partyStrength: 2, pastWork: 3, personalBase: 6, religiousCasteBase: 3, digitalSentiment: 2 },
    notes: { incumbencyEffect: 'N/A', partyStrength: 'Weak/Local only', pastWork: 'Limited record', personalBase: 'Hyper-local community', religiousCasteBase: 'Minority niche', digitalSentiment: 'Low visibility' },
  },
]

type Tab = 'matrix' | 'dashboard'

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>(DEMO_CANDIDATES)
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS)
  const [tab, setTab] = useState<Tab>('matrix')
  const [swingPercent, setSwingPercent] = useState(0)
  const [constituency, setConstituency] = useState<ConstituencyData | null>(
    DEMO_CONSTITUENCIES.find(c => c.name === 'Varanasi') || null
  )

  const addCandidate = (c: Candidate) => setCandidates(prev => [...prev, c])
  const removeCandidate = (id: string) => setCandidates(prev => prev.filter(c => c.id !== id))

  const constituencyName = constituency?.name || candidates[0]?.constituency || 'No Constituency'

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div>
            <h1>🗳 Electoral Analytics</h1>
            <p>Predictive Political Strategy Matrix — Multi-Dimensional PoW Forecasting</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="constituency-badge">{constituencyName}</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
              {candidates.length} candidate{candidates.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        {/* Tabs */}
        <div className="tabs">
          <button className={tab === 'matrix' ? 'tab active' : 'tab'} onClick={() => setTab('matrix')}>
            📊 Matrix & Input
          </button>
          <button className={tab === 'dashboard' ? 'tab active' : 'tab'} onClick={() => setTab('dashboard')}>
            🎯 PoW Dashboard
          </button>
        </div>

        {tab === 'matrix' && (
          <div className="two-col">
            <div className="left-col">
              <CandidateForm
                onAdd={addCandidate}
                existingCount={candidates.length}
                defaultConstituency={constituencyName}
              />
              <MatrixTable candidates={candidates} onRemove={removeCandidate} />
            </div>
            <div className="right-col">
              <WeightsPanel weights={weights} onChange={setWeights} />
              <DemographicPanel constituency={constituency} onSelect={setConstituency} />
            </div>
          </div>
        )}

        {tab === 'dashboard' && (
          <PoWDashboard
            candidates={candidates}
            weights={weights}
            swingPercent={swingPercent}
            onSwingChange={setSwingPercent}
            constituency={constituencyName}
          />
        )}
      </main>
    </div>
  )
}
