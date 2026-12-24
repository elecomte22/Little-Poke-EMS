/** Turns a display name into a valid username, or null if too little is left of it. */
export function usernameFromDisplayName(displayName: string): string | null {
  const username = displayName
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .slice(0, 24)
    .replace(/^_+|_+$/g, "");
  return username.length >= 3 ? username : null;
}
