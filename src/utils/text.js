/** Trim text to a meta-description-friendly length at a word boundary. */
export const clip = (s, n = 160) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  return `${t.slice(0, n - 1).replace(/[\s,;:.–—-]+\S*$/, '')}…`;
};
