// Experience started: September 2021
// Auto-calculates from current date — no manual updates needed
const EXPERIENCE_START = new Date('2021-09-01')

export function getExperience() {
  const now = new Date()
  let years = now.getFullYear() - EXPERIENCE_START.getFullYear()
  let months = now.getMonth() - EXPERIENCE_START.getMonth()
  if (months < 0) { years--; months += 12 }
  return {
    years,
    months,
    label: `${years} years ${months} months`,
    short: `${years}+ years`,
  }
}
