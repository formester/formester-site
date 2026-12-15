// How many people and teams use Formester. Every page and blog post reads the counts from here.
// Source: confirmed users in the app, 64,464 on 15 Dec 2026, rounded down.
// To update a count, change it here. Blog posts write {{userCount}}, {{userCountShort}} or {{teamCount}}.

/** The user count in full, e.g. "Trusted by 64,000+ users". */
export const USER_COUNT = '64,000+'

/** The user count for tight stat tiles, e.g. "64k+". */
export const USER_COUNT_SHORT = '64k+'

/** The team count, e.g. "Trusted by 64,000+ teams". Same as the user count until we track teams on their own. */
export const TEAM_COUNT = USER_COUNT
