
export function filterCandidates(candidates, filters) {
  return candidates.filter(c => c.yearsOfExperience >= filters.minimumExperience)
}
