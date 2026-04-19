import { Candidate, Weights, PoWResult, FACTOR_LABELS } from './types'

export function computePoW(
  candidates: Candidate[],
  weights: Weights,
  swingPercent = 0
): PoWResult[] {
  if (candidates.length === 0) return []

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0)

  const weighted = candidates.map((c) => {
    const score =
      (c.scores.incumbencyEffect * weights.incumbencyEffect +
        c.scores.partyStrength * weights.partyStrength +
        c.scores.pastWork * weights.pastWork +
        c.scores.personalBase * weights.personalBase +
        c.scores.religiousCasteBase * weights.religiousCasteBase +
        c.scores.digitalSentiment * weights.digitalSentiment) /
      totalWeight

    return { candidateId: c.id, candidateName: c.name, weightedScore: score }
  })

  const totalScore = weighted.reduce((a, b) => a + b.weightedScore, 0)

  const results: PoWResult[] = weighted.map((w) => {
    const candidate = candidates.find((c) => c.id === w.candidateId)!
    const gaps: string[] = []
    const strengths: string[] = []

    const factors = Object.keys(weights) as (keyof Weights)[]
    factors.forEach((f) => {
      if (candidate.scores[f] < 4) {
        gaps.push(`Weak on ${FACTOR_LABELS[f]} (${candidate.scores[f]}/10)`)
      } else if (candidate.scores[f] >= 8) {
        strengths.push(`Strong on ${FACTOR_LABELS[f]} (${candidate.scores[f]}/10)`)
      }
    })

    const basePow = totalScore > 0 ? (w.weightedScore / totalScore) * 100 : 0

    // Swing voter adjustment: swing voters go to highest digital sentiment candidate
    let swingBonus = 0
    if (swingPercent > 0) {
      const maxSentiment = Math.max(...candidates.map(c => c.scores.digitalSentiment))
      if (candidate.scores.digitalSentiment === maxSentiment) {
        swingBonus = swingPercent * 0.6  // 60% of swing goes to best digital candidate
      } else {
        swingBonus = -(swingPercent * 0.2) // others lose slightly
      }
    }

    const powWithSwing = Math.min(100, Math.max(0, basePow + swingBonus))

    return {
      candidateId: w.candidateId,
      candidateName: w.candidateName,
      weightedScore: parseFloat(w.weightedScore.toFixed(2)),
      pow: parseFloat(basePow.toFixed(1)),
      powWithSwing: parseFloat(powWithSwing.toFixed(1)),
      rank: 0,
      strategicGaps: gaps,
      strengths,
    }
  })

  results.sort((a, b) => b.weightedScore - a.weightedScore)
  results.forEach((r, i) => (r.rank = i + 1))

  return results
}

export function getTurnoutScenarios(
  candidates: Candidate[],
  weights: Weights,
  swingPercent = 0
): { scenario: string; results: PoWResult[] }[] {
  const base = computePoW(candidates, weights, swingPercent)

  // Low turnout: boosts incumbency & personal base (loyal voters show up)
  const lowWeights = {
    ...weights,
    incumbencyEffect: weights.incumbencyEffect * 1.3,
    personalBase: weights.personalBase * 1.2,
    digitalSentiment: weights.digitalSentiment * 0.7,
  }
  const low = computePoW(candidates, lowWeights, swingPercent * 0.5)

  // High turnout: boosts party strength & digital sentiment (new voters mobilized)
  const highWeights = {
    ...weights,
    partyStrength: weights.partyStrength * 1.3,
    digitalSentiment: weights.digitalSentiment * 1.5,
    incumbencyEffect: weights.incumbencyEffect * 0.8,
  }
  const high = computePoW(candidates, highWeights, swingPercent * 1.5)

  return [
    { scenario: 'Base Turnout', results: base },
    { scenario: 'Low Turnout', results: low },
    { scenario: 'High Turnout', results: high },
  ]
}
