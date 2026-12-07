/**
 * Joins the id-keyed registries of every unit into one. Ids must be unique
 * across the whole site, so a repeat is an error, not a silent overwrite.
 */
export function mergeById<T>(kind: string, groups: Record<string, T>[]): Record<string, T> {
  const merged: Record<string, T> = {};
  for (const group of groups) {
    for (const [id, value] of Object.entries(group)) {
      if (id in merged) throw new Error(`Duplicate ${kind} id "${id}"`);
      merged[id] = value;
    }
  }
  return merged;
}
