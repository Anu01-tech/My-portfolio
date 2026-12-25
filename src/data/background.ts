export interface Role {
  title: string
  organisation: string
  period: string
  /** Add responsibilities and outcomes here; they appear under the role. */
  points?: string[]
}

export const experience: Role[] = [
  { title: 'Machine Learning Engineer Intern', organisation: 'Netkathir Technologies', period: 'June 2026' },
  { title: 'Research Intern (AI/ML Engineer)', organisation: 'SRM Institute of Science and Technology', period: 'From April 2026' },
  { title: 'AI Engineer Intern', organisation: 'Aenexz', period: 'March – May 2026' },
]

export const education = [
  {
    title: 'B.Tech, Computer Science and Engineering',
    detail: 'Specialisation in Artificial Intelligence & Machine Learning',
    organisation: 'SRM University',
    period: '2024 – 2028',
    score: 'CGPA 9.22',
  },
]

export const certifications = [
  { name: 'Basics of AI', issuer: 'UniAthena / Cambridge International Qualifications', date: 'July 2026' },
  { name: 'AI-Enabled Applications for Customer Service', issuer: 'IBM SkillsBuild' },
  { name: 'Full Stack Development and Applied AI', issuer: 'NxtWave', date: 'October 2025' },
  { name: 'SQL', issuer: 'NxtWave' },
  { name: 'Static & Responsive Web Development', issuer: 'NxtWave' },
]

export const activities = [
  { name: 'IIC Regional Meet 2025', detail: 'Attended at St. Joseph’s Institute of Technology, Chennai, 28 November 2025' },
]
