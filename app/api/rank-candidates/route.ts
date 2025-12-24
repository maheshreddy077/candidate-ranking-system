import { NextResponse } from 'next/server'
import { parseJobDescription } from '@/lib/utils/jdParser'
import { filterCandidates } from '@/lib/utils/candidateFilter'
import { scoreAndRankCandidates } from '@/lib/utils/candidateScorer'

// ✅ Correct relative path
const candidates = require('../../../data/candidates.json')

export async function POST(req: Request) {
  try {
    const { jobDescription, recruiterFilters } = await req.json()

    const parsedJD = parseJobDescription(jobDescription)
    const filtered = filterCandidates(candidates, recruiterFilters)
    const ranked = scoreAndRankCandidates(filtered, parsedJD)

    return NextResponse.json({
      rankedCandidates: ranked,
      totalCandidates: candidates.length,
      filteredCount: filtered.length,
    })
  } catch (error) {
    console.error('API ERROR:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
