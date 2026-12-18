// The counts from userCount.js in German number format, for the German pages.
import * as en from './userCount.js'

/**
 * Drops the plus too, since German copy says "über" instead.
 * @param {string} count e.g. "56,000+"
 * @returns {string} e.g. "56.000"
 */
const toGerman = (count) => count.replace('+', '').replaceAll(',', '.')

/** The user count, e.g. "Von über 56.000 Nutzern verwendet". */
export const USER_COUNT = toGerman(en.USER_COUNT)

/** The team count, e.g. "Von über 37.000 Teams genutzt". */
export const TEAM_COUNT = toGerman(en.TEAM_COUNT)
