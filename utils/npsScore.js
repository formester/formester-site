/**
 * Works out a Net Promoter Score from the number of people who gave each score.
 * @param {Array<number|string>} counts Answers per score, index 0 to 10. Empty, negative and invalid values count as 0.
 * @returns {{total: number, promoters: number, passives: number, detractors: number, score: number|null}}
 */
export function npsScore(counts) {
  const people = Array.from({ length: 11 }, (_, i) => Math.max(0, Math.floor(Number(counts[i])) || 0))
  const sum = (from, to) => people.slice(from, to + 1).reduce((a, b) => a + b, 0)
  const detractors = sum(0, 6)
  const passives = sum(7, 8)
  const promoters = sum(9, 10)
  const total = detractors + passives + promoters
  // "+ 0" turns -0 into 0.
  const score = total ? Math.round(((promoters - detractors) / total) * 100) + 0 : null
  return { total, promoters, passives, detractors, score }
}

/**
 * Suggests what to do next, based on which group matters most in the result.
 * @param {{total: number, promoters: number, passives: number, detractors: number}} result From npsScore()
 * @returns {string}
 */
export function npsNextStep({ total, promoters, passives, detractors }) {
  if (!total) return ''
  if (detractors >= promoters && detractors > 0) {
    return 'Contact the people who scored 0 to 6 first. Ask what went wrong, then fix the reason that comes up most.'
  }
  if (passives >= promoters) {
    return 'Most of your room to grow is in the 7s and 8s. Ask those customers what would have made it a 9.'
  }
  return detractors
    ? 'Ask your promoters for a review or a referral, and ask your detractors what went wrong.'
    : 'Ask your promoters for a review or a referral while they’re happy with you.'
}
