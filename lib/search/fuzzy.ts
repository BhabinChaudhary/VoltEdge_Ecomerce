/** Normalize text for comparison */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ");
}

/** Levenshtein distance for typo tolerance */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[a.length][b.length];
}

/** Similarity score 0–1 (1 = exact) */
export function fuzzySimilarity(a: string, b: string): number {
  const na = normalizeSearchText(a);
  const nb = normalizeSearchText(b);
  if (!na || !nb) return 0;
  if (na === nb) return 1;
  if (nb.includes(na) || na.includes(nb)) return 0.92;

  const maxLen = Math.max(na.length, nb.length);
  const distance = levenshtein(na, nb);
  return Math.max(0, 1 - distance / maxLen);
}

/** Token-level fuzzy match against haystack words */
export function tokenFuzzyScore(query: string, haystack: string): number {
  const qTokens = normalizeSearchText(query).split(" ").filter(Boolean);
  const hTokens = normalizeSearchText(haystack).split(" ").filter(Boolean);
  if (qTokens.length === 0) return 0;

  let total = 0;
  for (const qt of qTokens) {
    let best = 0;
    for (const ht of hTokens) {
      best = Math.max(best, fuzzySimilarity(qt, ht));
      if (ht.startsWith(qt) || qt.startsWith(ht)) {
        best = Math.max(best, 0.88);
      }
    }
    if (hTokens.some((ht) => ht.includes(qt) || qt.includes(ht))) {
      best = Math.max(best, 0.85);
    }
    total += best;
  }

  return total / qTokens.length;
}
