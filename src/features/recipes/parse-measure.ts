/**
 * Parse a free-text measure string into a numeric quantity and a unit.
 *
 * Handles integers (`200`), decimals (`1.5`), simple fractions (`1/2`),
 * mixed numbers (`1 1/2`), and unicode fraction characters (`½`).
 * The rest of the string after the number becomes the unit.
 *
 * Returns `{ quantity: null, unit: null }` when the string cannot be parsed
 * — the caller keeps the original text in `measure`.
 */

const UNICODE_FRAC: Record<string, number> = {
  "½": 1 / 2,
  "⅓": 1 / 3,
  "⅔": 2 / 3,
  "¼": 1 / 4,
  "¾": 3 / 4,
  "⅕": 1 / 5,
  "⅖": 2 / 5,
  "⅗": 3 / 5,
  "⅘": 4 / 5,
  "⅙": 1 / 6,
  "⅚": 5 / 6,
  "⅛": 1 / 8,
  "⅜": 3 / 8,
  "⅝": 5 / 8,
  "⅞": 7 / 8,
};

const UNICODE_FRAC_CHARS = Object.keys(UNICODE_FRAC).join("");

// Three alternatives tried in order:
//   1) mixed number:    "1 1/2"   → groups 1, 2, 3
//   2) simple fraction: "3/4"     → groups 4, 5
//   3) plain number:    "200"     → group 6
// After any of those, an optional unicode fraction character (group 7).
const NUMBER_RE = new RegExp(
  `^\\s*(?:` +
    `(\\d+)\\s+(\\d+)/(\\d+)` +        // mixed: whole num/den
    `|(\\d+)/(\\d+)` +                  // fraction: num/den
    `|(\\d+(?:\\.\\d+)?)` +             // plain number
  `)` +
  `\\s*([${UNICODE_FRAC_CHARS}])?` +          // optional unicode fraction
  `\\s*`,
);

export type ParsedMeasure = {
  quantity: number | null;
  unit: string | null;
};

export function parseMeasure(raw: string): ParsedMeasure {
  const text = raw.trim();
  if (!text) return { quantity: null, unit: null };

  // Try standalone unicode fraction first (e.g. "½ tsp")
  const firstChar = text[0];
  if (firstChar && firstChar in UNICODE_FRAC) {
    const qty = UNICODE_FRAC[firstChar];
    const rest = text.slice(1).trim();
    return { quantity: qty, unit: rest || null };
  }

  const m = NUMBER_RE.exec(text);
  if (!m) return { quantity: null, unit: null };

  const [matched, mixWhole, mixNum, mixDen, fracNum, fracDen, plain, uFrac] = m;

  let qty = 0;

  if (mixWhole !== undefined) {
    // Mixed number: "1 1/2"
    qty = parseFloat(mixWhole);
    const denom = parseFloat(mixDen);
    if (denom !== 0) qty += parseFloat(mixNum) / denom;
  } else if (fracNum !== undefined) {
    // Simple fraction: "3/4"
    const denom = parseFloat(fracDen);
    if (denom !== 0) qty = parseFloat(fracNum) / denom;
  } else if (plain !== undefined) {
    // Plain number: "200", "1.5"
    qty = parseFloat(plain);
  } else {
    return { quantity: null, unit: null };
  }

  if (uFrac) qty += UNICODE_FRAC[uFrac] ?? 0;

  if (!Number.isFinite(qty)) return { quantity: null, unit: null };

  const rest = text.slice(matched.length).trim();
  const unit = rest || null;

  return { quantity: qty, unit };
}
