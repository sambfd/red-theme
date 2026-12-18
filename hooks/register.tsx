import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { TIGER_D, TIGER_SHAPE, TIGER_WIDTH } from './tiger-path'

// Tiger red, a shade darker: warm amber-rust surfaces by day, deep ember by night.
const TIGER = '#c4501a'
const TIGER_DARK_MODE = '#d9662a'

const { theme, problems } = makeColors({
  label: 'Tiger',
  roles: { accent: TIGER, danger: '#b3261e', success: '#3f7d3a', warning: '#a86f14', pro: '#7d3f6e' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f5e6dc',
        'surface-1': '#f8ede5',
        'surface-2': '#fbf4ef',
        'text-primary': '#2b1a12',
        'text-secondary': '#57392a',
        'text-muted': '#6d4c3c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c120d',
        'surface-1': '#251812',
        'surface-2': '#2e1e16',
        'surface-3': '#36241a',
        'text-primary': '#f6eae3',
        'text-secondary': '#d9c3b6',
        'text-muted': '#b69c8e',
      },
    },
  },
})

// Two whole tigers behind the conversation, in tiger red at low contrast, back to back with
// their bodies overlapping in the middle and each face cut in half by the window's edge. Each
// tiger gets 75% of the width, so they overlap by about half of it, and the frame stops
// above the paws so the tigers fill more of the height. The right tiger sits lower than the
// left, by 130 units of the drawing so the step scales with the tigers, and stands in front:
// its solid outline, in the background colour, hides the left tiger wherever they overlap.
// The paths are drawn once and placed with <use>, the right tiger mirrored.
const FRONT = `translate(${TIGER_WIDTH} 130) scale(-1 1)`

const SCENE = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">',
  '<style>',
  `.bg,.s{fill:#f5e6dc}.t{fill:${TIGER};fill-rule:evenodd;opacity:0.24}`,
  `@media (prefers-color-scheme: dark){.bg,.s{fill:#1c120d}.t{fill:${TIGER_DARK_MODE};opacity:0.3}}`,
  '</style>',
  `<defs><path id="tiger" class="t" d="${TIGER_D}"/><path id="shape" class="s" d="${TIGER_SHAPE}"/></defs>`,
  '<rect class="bg" x="0" y="0" width="100%" height="100%"/>',
  '<svg x="0" y="0" width="75%" height="100%" viewBox="165 -20 925 740" preserveAspectRatio="xMinYMax meet">',
  '<use href="#tiger"/>',
  '</svg>',
  '<svg x="25%" y="0" width="75%" height="100%" viewBox="-20 -20 925 740" preserveAspectRatio="xMaxYMax meet">',
  `<use href="#shape" transform="${FRONT}"/>`,
  `<use href="#tiger" transform="${FRONT}"/>`,
  '</svg>',
  '</svg>',
].join('')

const LOOK: ThemeSetArgs = { colors: theme, backdrop: { scene: 'tiger', glass: { blur: 0 } } }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Two snarling tigers, back to back and overlapping in the middle, the lower one in front, drawn in tiger red behind the conversation" />
  })
}
