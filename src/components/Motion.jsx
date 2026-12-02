import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const ease = [0.16, 1, 0.3, 1]

// Heading whose words slide up one after another when scrolled into view.
// parts: array of strings or { text, accent: true } for gradient words.
export function SplitHeading({ as: Tag = 'h2', parts, className = '', immediate = false }) {
  const reduce = useReducedMotion()
  const words = []
  parts.forEach((p) => {
    const item = typeof p === 'string' ? { text: p } : p
    item.text.split(' ').filter(Boolean).forEach((w) => words.push({ w, accent: item.accent, br: false }))
    if (item.br) words.push({ br: true })
  })
  const MotionTag = motion[Tag]
  return (
    <MotionTag
      className={`split ${className}`}
      initial={reduce ? false : 'hidden'}
      {...(immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } })}
      transition={{ staggerChildren: 0.06, delayChildren: immediate ? 0.15 : 0 }}
    >
      {words.map((x, i) =>
        x.br ? (
          <br key={i} />
        ) : (
          <Fragment key={i}>
            <span className="split-mask">
              <motion.span
                className={`split-word ${x.accent ? 'grad-text' : ''}`}
                variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease } } }}
              >
                {x.w}
              </motion.span>
            </span>{' '}
          </Fragment>
        ),
      )}
    </MotionTag>
  )
}

// Fades and lifts children into view once.
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

export function Icon({ name }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'chart') return <svg {...common}><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></svg>
  if (name === 'spark') return <svg {...common}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>
  if (name === 'pen') return <svg {...common}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
  if (name === 'check') return <svg {...common} width="14" height="14" strokeWidth="3"><path d="m5 12 5 5L20 7" /></svg>
  if (name === 'arrow') return <svg {...common} width="16" height="16"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  if (name === 'target') return <svg {...common}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>
  if (name === 'cursor') return <svg {...common}><path d="m4 4 7 17 2.5-7.5L21 11Z" /></svg>
  if (name === 'loop') return <svg {...common}><path d="M17 2l4 4-4 4" /><path d="M3 11V9a3 3 0 0 1 3-3h15" /><path d="m7 22-4-4 4-4" /><path d="M21 13v2a3 3 0 0 1-3 3H3" /></svg>
  if (name === 'play') return <svg {...common} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z" /></svg>
  return null
}
