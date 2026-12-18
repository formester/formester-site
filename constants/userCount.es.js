// The counts from userCount.js in Spanish number format, for the Spanish pages.
import * as en from './userCount.js'

/**
 * Drops the plus too, since Spanish copy says "más de" instead.
 * @param {string} count e.g. "56,000+"
 * @returns {string} e.g. "56.000"
 */
const toSpanish = (count) => count.replace('+', '').replaceAll(',', '.')

/** The user count, e.g. "Más de 56.000 usuarios". */
export const USER_COUNT = toSpanish(en.USER_COUNT)

/** The team count, e.g. "Más de 37.000 equipos". */
export const TEAM_COUNT = toSpanish(en.TEAM_COUNT)
