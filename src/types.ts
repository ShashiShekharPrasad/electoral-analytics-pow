export type CandidateType = 'Incumbent' | 'Challenger' | 'Independent'

export interface OSINTProfile {
  legislativeRecord: string       // e.g. "Passed 3 bills, 80% attendance"
  fundUtilization: string         // e.g. "₹12Cr MPLAD, 70% utilized"
  socialMediaFollowers: number    // numeric
  recentNewsHeadline: string      // latest OSINT headline
  victoryMargins: string          // e.g. "Won 2019 by 45,000 votes"
  localInfluence: string          // e.g. "Strong in rural belt"
}

export interface Candidate {
  id: string
  name: string
  party: string
  type: CandidateType
  constituency: string
  osint: OSINTProfile
  scores: {
    incumbencyEffect: number      // 0-10
    partyStrength: number         // 0-10
    pastWork: number              // 0-10
    personalBase: number          // 0-10
    religiousCasteBase: number    // 0-10
    digitalSentiment: number      // 0-10
  }
  notes: {
    incumbencyEffect: string
    partyStrength: string
    pastWork: string
    personalBase: string
    religiousCasteBase: string
    digitalSentiment: string
  }
}

export interface DemographicData {
  hinduPercent: number
  muslimPercent: number
  christianPercent: number
  otherReligionPercent: number
  scPercent: number               // Scheduled Caste
  stPercent: number               // Scheduled Tribe
  obcPercent: number              // Other Backward Classes
  generalPercent: number
  urbanPercent: number
  ruralPercent: number
  literacyRate: number
  avgVoterTurnout: number         // historical average %
}

export interface ConstituencyData {
  name: string
  state: string
  demographics: DemographicData
  historicalWinner: string
  historicalParty: string
  lastMargin: number              // votes
}

export interface Weights {
  incumbencyEffect: number
  partyStrength: number
  pastWork: number
  personalBase: number
  religiousCasteBase: number
  digitalSentiment: number
}

export interface PoWResult {
  candidateId: string
  candidateName: string
  weightedScore: number
  pow: number           // 0-100 %
  powWithSwing: number  // adjusted for swing voters
  rank: number
  strategicGaps: string[]
  strengths: string[]
}

export const DEFAULT_WEIGHTS: Weights = {
  incumbencyEffect: 20,
  partyStrength: 20,
  pastWork: 15,
  personalBase: 20,
  religiousCasteBase: 15,
  digitalSentiment: 10,
}

export const FACTOR_LABELS: Record<keyof Weights, string> = {
  incumbencyEffect: 'Incumbency Effect',
  partyStrength: 'Party Strength',
  pastWork: 'Past Work (OSINT)',
  personalBase: 'Personal Base',
  religiousCasteBase: 'Religious / Caste Base',
  digitalSentiment: 'Digital Sentiment',
}

export const DEMO_CONSTITUENCIES: ConstituencyData[] = [
  {
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    demographics: {
      hinduPercent: 78, muslimPercent: 20, christianPercent: 1, otherReligionPercent: 1,
      scPercent: 21, stPercent: 1, obcPercent: 42, generalPercent: 36,
      urbanPercent: 55, ruralPercent: 45, literacyRate: 75, avgVoterTurnout: 58,
    },
    historicalWinner: 'Narendra Modi', historicalParty: 'BJP', lastMargin: 479505,
  },
  {
    name: 'Amethi',
    state: 'Uttar Pradesh',
    demographics: {
      hinduPercent: 82, muslimPercent: 16, christianPercent: 1, otherReligionPercent: 1,
      scPercent: 22, stPercent: 2, obcPercent: 40, generalPercent: 36,
      urbanPercent: 20, ruralPercent: 80, literacyRate: 67, avgVoterTurnout: 52,
    },
    historicalWinner: 'Smriti Irani', historicalParty: 'BJP', lastMargin: 55120,
  },
  {
    name: 'Mumbai North',
    state: 'Maharashtra',
    demographics: {
      hinduPercent: 65, muslimPercent: 18, christianPercent: 8, otherReligionPercent: 9,
      scPercent: 12, stPercent: 3, obcPercent: 35, generalPercent: 50,
      urbanPercent: 98, ruralPercent: 2, literacyRate: 89, avgVoterTurnout: 48,
    },
    historicalWinner: 'Gopal Shetty', historicalParty: 'BJP', lastMargin: 464638,
  },
  {
    name: 'Hyderabad',
    state: 'Telangana',
    demographics: {
      hinduPercent: 55, muslimPercent: 40, christianPercent: 3, otherReligionPercent: 2,
      scPercent: 15, stPercent: 2, obcPercent: 38, generalPercent: 45,
      urbanPercent: 90, ruralPercent: 10, literacyRate: 83, avgVoterTurnout: 50,
    },
    historicalWinner: 'Asaduddin Owaisi', historicalParty: 'AIMIM', lastMargin: 282957,
  },
]
