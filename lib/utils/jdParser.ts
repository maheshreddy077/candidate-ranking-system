import { JobDescription } from '@/types/candidate'

const SKILLS = [
  'JavaScript','TypeScript','React','Node.js','MongoDB',
  'AWS','Docker','Express','Next.js'
]

export function parseJobDescription(text: string): JobDescription {
  const lower = text.toLowerCase()

  const experienceMatch = lower.match(/(\d+)\s*years/)
  const minimumExperience = experienceMatch ? Number(experienceMatch[1]) : 0

  const requiredSkills: string[] = []
  const preferredSkills: string[] = []

  SKILLS.forEach(skill => {
    if (lower.includes(skill.toLowerCase())) {
      if (lower.includes('preferred')) {
        preferredSkills.push(skill)
      } else {
        requiredSkills.push(skill)
      }
    }
  })

  return {
    rawText: text,
    requiredSkills,
    preferredSkills,
    minimumExperience
  }
}
