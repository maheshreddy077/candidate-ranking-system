
export function scoreAndRankCandidates(candidates, jd) {
  return candidates.map(c => ({
    ...c,
    finalScore: 0.8,
    matchedSkills: c.skills,
    missingSkills: [],
    experienceFit: true
  }))
}
