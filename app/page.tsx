'use client'

import { useState } from 'react'
import { RankedCandidate } from '@/types/candidate'

export default function Page() {
  const [jobDescription, setJobDescription] = useState('')
  const [results, setResults] = useState<RankedCandidate[]>([])
  const [rawResponse, setRawResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const rankCandidates = async () => {
    setError(null)

    if (!jobDescription.trim()) {
      alert('Please enter a job description')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/rank-candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription,
          recruiterFilters: {
            skills: [],
            minimumExperience: 0,
            locations: [],
          },
        }),
      })

      const data = await response.json()

      // 🔍 DEBUG: show full API response
      setRawResponse(data)

      // ✅ Safe assignment
      setResults(
        Array.isArray(data?.rankedCandidates) ? data.rankedCandidates : []
      )
    } catch (err) {
      console.error(err)
      setError('API call failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1 style={{ fontSize: 28, fontWeight: 'bold' }}>
        Candidate Filtering & Ranking System
      </h1>

      <p style={{ marginTop: 8, color: '#555' }}>
        Paste a Job Description and rank candidates based on skills and experience.
      </p>

      <textarea
        style={{
          width: '100%',
          height: 140,
          marginTop: 16,
          padding: 10,
        }}
        placeholder="Paste Job Description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <br /><br />

      <button
        onClick={rankCandidates}
        disabled={loading}
        style={{
          padding: '10px 16px',
          fontSize: 16,
          cursor: 'pointer',
        }}
      >
        {loading ? 'Ranking...' : 'Rank Candidates'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <hr style={{ margin: '24px 0' }} />

      {/* 🔍 DEBUG OUTPUT */}
      <details style={{ marginBottom: 20 }}>
        <summary>Debug: API Response</summary>
        <pre style={{ background: '#f5f5f5', padding: 10 }}>
          {JSON.stringify(rawResponse, null, 2)}
        </pre>
      </details>

      {results.length === 0 ? (
        <p>No results yet.</p>
      ) : (
        <div>
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>
            Ranked Candidates
          </h2>

          {results.map((c, index) => (
            <div
              key={c.id}
              style={{
                border: '1px solid #ddd',
                padding: 12,
                marginBottom: 12,
              }}
            >
              <strong>
                #{index + 1} {c.name}
              </strong>
              <p>Experience: {c.yearsOfExperience} years</p>
              <p>Location: {c.location}</p>
              <p>
                Match Score:{' '}
                <strong>{(c.finalScore * 100).toFixed(0)}%</strong>
              </p>
              <p>
                <strong>Matched Skills:</strong>{' '}
                {c.matchedSkills.join(', ') || 'None'}
              </p>
              <p>
                <strong>Missing Skills:</strong>{' '}
                {c.missingSkills.join(', ') || 'None'}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
