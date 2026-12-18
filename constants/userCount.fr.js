// The counts from userCount.js in French number format, for the French pages.
import * as en from './userCount.js'

/**
 * Drops the plus too, since French copy says "plus de" instead. The thousands
 * separator is a no-break space, so the number never splits across lines.
 * @param {string} count e.g. "56,000+"
 * @returns {string} e.g. "56 000"
 */
const toFrench = (count) => count.replace('+', '').replaceAll(',', ' ')

/** The user count, e.g. "Plus de 56 000 utilisateurs". */
export const USER_COUNT = toFrench(en.USER_COUNT)

/** The team count, e.g. "Plus de 37 000 équipes". */
export const TEAM_COUNT = toFrench(en.TEAM_COUNT)
