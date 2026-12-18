// The counts from userCount.js in Brazilian number format, for the Portuguese pages.
import * as en from './userCount.js'

/**
 * Drops the plus too, since Portuguese copy says "mais de" instead.
 * @param {string} count e.g. "56,000+"
 * @returns {string} e.g. "56.000"
 */
const toPortuguese = (count) => count.replace('+', '').replaceAll(',', '.')

/** The user count, e.g. "Mais de 56.000 usuários". */
export const USER_COUNT = toPortuguese(en.USER_COUNT)

/** The team count, e.g. "Mais de 37.000 equipes". */
export const TEAM_COUNT = toPortuguese(en.TEAM_COUNT)
