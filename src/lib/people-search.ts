export const MIN_QUERY = 2;
export const MAX_RESULTS = 20;

// Tidies what was typed: trims, drops a leading @, collapses spaces, caps the length.
export function cleanQuery(raw: string | string[] | undefined) {
  const s = Array.isArray(raw) ? raw[0] : raw;
  return (s ?? "").trim().replace(/^@/, "").replace(/\s+/g, " ").slice(0, 60).trim();
}

// One PostgREST `or` filter per word, so "jane smi" matches "Smith, Jane" too.
// Wildcards and quotes are removed, and "_" (common in usernames) is matched literally.
export function nameFilters(query: string) {
  return query
    .replace(/[%*\\"]/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => {
      const pattern = `"%${word.replace(/_/g, "\\\\_")}%"`;
      return `display_name.ilike.${pattern},username.ilike.${pattern}`;
    });
}
