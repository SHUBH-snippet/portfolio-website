import type { ThemeRegistration } from 'shiki'

/**
 * Syntax theme for case-study code excerpts.
 *
 * Written by hand rather than picking a bundled shiki theme, for one reason: the
 * bundled dark themes all spend five or six hues, and this site spends exactly
 * one. Dropping `github-dark` into a page whose entire design argument is
 * restraint undoes the argument in the one place a developer looks hardest.
 *
 * So the palette is the site's own text ramp — ink, muted, dim — plus the accent
 * on the two token classes that carry the most meaning when you skim code you
 * have never seen: strings and numbers. Keywords and types are separated by
 * lightness rather than hue.
 *
 * `background` is set but unused: rehype-pretty-code is configured with
 * `keepBackground: false` so the surface comes from CSS and stays consistent with
 * the rest of the page.
 *
 * The token rules live under `tokenColors`, not `settings`, even though shiki
 * accepts either. rehype-pretty-code decides whether a theme *object* is an
 * inline theme or a name→theme map by looking for a `tokenColors` key
 * (`isJSONTheme`); without it, the object is read as a map, `Object.values()`
 * yields the bare name `'portfolio-dark'`, and shiki is asked to load that from a
 * bundle it isn't in — a build-time "Theme is not included in this bundle" error.
 * shiki's `normalizeTheme` then copies `tokenColors` back onto `settings` for us.
 */

const INK = '#e6e9ef' // --color-ink
const MUTED = '#8b95a6' // --color-muted
const DIM = '#5c6675' // --color-dim
const ACCENT = '#5ee6a8' // --color-accent

/** Between muted and dim, for keywords — present, but never louder than a name. */
const KEYWORD = '#9aa8c4'
/** Between ink and muted, for type names. */
const TYPE = '#b8c3d4'
/** A desaturated step off the accent, so numbers read as kin to strings. */
const NUMBER = '#7fd8bd'
/** Below dim, for punctuation. Structure you can see without reading. */
const PUNCT = '#4e5766'

export const codeTheme: ThemeRegistration = {
  name: 'portfolio-dark',
  type: 'dark',
  colors: {
    'editor.foreground': INK,
    'editor.background': '#0b0d10',
  },
  // `tokenColors`, not `settings` — see the note above on isJSONTheme. shiki
  // treats the two as synonyms; rehype-pretty-code does not.
  tokenColors: [
    { settings: { foreground: INK, background: '#0b0d10' } },

    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: DIM, fontStyle: 'italic' },
    },

    {
      scope: [
        'keyword',
        'keyword.control',
        'keyword.operator.new',
        'keyword.operator.expression',
        'storage',
        'storage.type',
        'storage.modifier',
        'variable.language',
        'constant.language',
        'entity.name.tag',
        'meta.tag',
      ],
      settings: { foreground: KEYWORD },
    },

    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'constant.other.symbol',
        'meta.attribute-selector',
      ],
      settings: { foreground: ACCENT },
    },

    {
      scope: ['constant.numeric', 'constant.character', 'constant.other', 'support.constant'],
      settings: { foreground: NUMBER },
    },

    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'entity.name.namespace',
        'support.type',
        'support.class',
        'entity.other.inherited-class',
      ],
      settings: { foreground: TYPE },
    },

    {
      // Names — the thing you actually scan for — get the brightest step.
      scope: ['entity.name.function', 'support.function', 'meta.function-call', 'variable.function'],
      settings: { foreground: INK },
    },

    {
      scope: [
        'variable',
        'variable.other',
        'variable.parameter',
        'meta.object-literal.key',
        'support.variable',
        'entity.other.attribute-name',
      ],
      settings: { foreground: MUTED },
    },

    {
      scope: [
        'punctuation',
        'meta.brace',
        'keyword.operator',
        'punctuation.definition.template-expression',
      ],
      settings: { foreground: PUNCT },
    },

    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#ff9b9b' } },
  ],
}

/**
 * Languages loaded into the highlighter. Kept to what the case studies actually
 * use: shiki loads a grammar per entry, and every unused one is build time spent
 * on nothing.
 */
export const codeLanguages = ['ts', 'tsx', 'js', 'sql', 'bash', 'json', 'yaml'] as const
