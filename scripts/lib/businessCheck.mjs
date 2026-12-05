// Helpers for scripts/check-businesses.mjs, kept separate so they can be tested without the network.

/**
 * The Australian Business Register's JSON answer comes wrapped in a callback: callback({...}).
 * Returns its status ("Active" / "Cancelled"), every name it lists (entity and business names),
 * and any error message it gave.
 */
export function parseAbrJson(text) {
  const json = JSON.parse(String(text).trim().replace(/^[\w$]*\(/, '').replace(/\);?$/, ''));
  const names = [json.EntityName, ...(json.BusinessName ?? []).map((n) => (typeof n === 'string' ? n : n?.OrganisationName))].filter(Boolean);
  return { status: json.AbnStatus || json.AcnStatus || '', names, message: json.Message || '' };
}

/** "Acme Bakery Pty Ltd" vs "ACME BAKERY PTY. LTD." → a match (case, punctuation and "the" ignored). */
export function nameMatches(given, names) {
  const norm = (s) => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').replace(/\b(the|pty|ltd|limited|proprietary|inc|llc)\b/g, ' ').replace(/\s+/g, ' ').trim();
  const g = norm(given);
  return !!g && names.some((n) => norm(n) === g);
}
