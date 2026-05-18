import {
  animate,
  createDrawable,
  createScope,
  createTimeline,
  stagger,
  type Timeline,
  type JSAnimation,
} from 'animejs'
import { useEffect, useMemo, useRef } from 'react'

const SCROLL_TIMELINE_MS = 1000
const FRAGMENT_SELECTOR = '[data-diag-fragment]'
const DRAW_SELECTOR = '[data-diag-draw]'
const PULSE_SELECTOR = '[data-diag-pulse]'

type DiagnosticsBreakdownProps = {
  className?: string
}

type ScatterTarget = {
  x: number
  y: number
  rotate: number
  scale: number
}

function getScrollProgress(terminalAnchor: HTMLElement | null): number {
  if (terminalAnchor) {
    const terminalTop =
      terminalAnchor.getBoundingClientRect().top + window.scrollY
    const end = Math.max(1, terminalTop - window.innerHeight * 0.12)
    return Math.min(1, Math.max(0, window.scrollY / end))
  }

  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  if (scrollable <= 0) return 0
  return Math.min(1, Math.max(0, window.scrollY / scrollable))
}

function getScatterTarget(index: number): ScatterTarget {
  const angle = index * 2.399963 + (index % 4) * 0.45
  const distance = 118 + (index % 7) * 26
  const marginPush = index % 2 === 0 ? 1.38 : 0.92

  return {
    x: Math.cos(angle) * distance * marginPush,
    y: Math.sin(angle) * distance * 0.88,
    rotate: ((index * 53) % 260) - 130,
    scale: 0.26 + (index % 6) * 0.1,
  }
}

function buildTickFragments() {
  return Array.from({ length: 16 }, (_, index) => {
    const angle = (index / 16) * Math.PI * 2 - Math.PI / 2
    const cx = 100 + Math.cos(angle) * 86
    const cy = 100 + Math.sin(angle) * 86
    const length = 5
    return {
      id: `tick-${index}`,
      draw: true,
      node: (
        <g
          key={`tick-${index}`}
          data-diag-fragment={`tick-${index}`}
          className="diag-hud-fragment"
          transform={`translate(${cx} ${cy}) rotate(${(angle * 180) / Math.PI + 90})`}
        >
          <line
            data-diag-draw
            x1={0}
            y1={-length}
            x2={0}
            y2={length}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </g>
      ),
    }
  })
}

function buildDotFragments() {
  return Array.from({ length: 20 }, (_, index) => {
    const angle = (index / 20) * Math.PI * 2
    const radius = 38 + (index % 5) * 14
    const cx = 100 + Math.cos(angle) * radius
    const cy = 100 + Math.sin(angle) * radius
    const size = index % 3 === 0 ? 1.2 : 0.8

    return {
      id: `dot-${index}`,
      draw: false,
      node: (
        <g
          key={`dot-${index}`}
          data-diag-fragment={`dot-${index}`}
          className="diag-hud-fragment"
          transform={`translate(${cx} ${cy})`}
        >
          <circle r={size} fill="currentColor" />
        </g>
      ),
    }
  })
}

function buildHashFragments() {
  return Array.from({ length: 12 }, (_, index) => {
    const angle = (index / 12) * Math.PI * 2 + 0.2
    const cx = 100 + Math.cos(angle) * 68
    const cy = 100 + Math.sin(angle) * 68

    return {
      id: `hash-${index}`,
      draw: false,
      node: (
        <g
          key={`hash-${index}`}
          data-diag-fragment={`hash-${index}`}
          className="diag-hud-fragment"
          transform={`translate(${cx} ${cy}) rotate(${(angle * 180) / Math.PI})`}
        >
          <line x1={-3} y1={0} x2={3} y2={0} stroke="currentColor" strokeWidth="0.5" />
          <line
            x1={-3}
            y1={2}
            x2={3}
            y2={2}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
      ),
    }
  })
}

const RING_FRAGMENTS = [
  { id: 'ring-outer', r: 88, dash: undefined },
  { id: 'ring-mid', r: 72, dash: '4 6' },
  { id: 'ring-inner', r: 56, dash: undefined },
  { id: 'ring-core', r: 40, dash: '2 5' },
] as const

const CORNER_PATHS = [
  { id: 'corner-nw', d: 'M 32 32 L 32 48 L 48 48' },
  { id: 'corner-ne', d: 'M 168 32 L 168 48 L 152 48' },
  { id: 'corner-sw', d: 'M 32 168 L 32 152 L 48 152' },
  { id: 'corner-se', d: 'M 168 168 L 168 152 L 152 152' },
] as const

const CROSSHAIR_LINES = [
  { id: 'cross-n', x1: 100, y1: 14, x2: 100, y2: 34 },
  { id: 'cross-s', x1: 100, y1: 166, x2: 100, y2: 186 },
  { id: 'cross-w', x1: 14, y1: 100, x2: 34, y2: 100 },
  { id: 'cross-e', x1: 166, y1: 100, x2: 186, y2: 100 },
] as const

const ARC_PATHS = [
  'M 100 24 A 76 76 0 0 1 176 100',
  'M 176 100 A 76 76 0 0 1 100 176',
  'M 100 176 A 76 76 0 0 1 24 100',
  'M 24 100 A 76 76 0 0 1 100 24',
] as const

export function DiagnosticsBreakdown({ className = '' }: DiagnosticsBreakdownProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<Timeline | null>(null)
  const idlePulseRef = useRef<JSAnimation | null>(null)
  const scatterTargetsRef = useRef<ScatterTarget[]>([])

  const tickFragments = useMemo(() => buildTickFragments(), [])
  const dotFragments = useMemo(() => buildDotFragments(), [])
  const hashFragments = useMemo(() => buildHashFragments(), [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    let scrollRaf = 0
    let scrollListenerActive = false

    const terminalAnchor = document.querySelector<HTMLElement>(
      '[data-diag-terminal-anchor]',
    )

    const applyScrollProgress = () => {
      const timeline = timelineRef.current
      if (!timeline) return

      const progress = getScrollProgress(terminalAnchor)
      timeline.seek(progress * timeline.duration, true)

      if (progress > 0.04) {
        idlePulseRef.current?.pause()
      } else {
        idlePulseRef.current?.resume()
      }
    }

    const onScroll = () => {
      if (scrollListenerActive) return
      scrollListenerActive = true
      scrollRaf = requestAnimationFrame(() => {
        applyScrollProgress()
        scrollListenerActive = false
      })
    }

    const scope = createScope({ root }).add(() => {
      const fragmentElements = Array.from(
        root.querySelectorAll<SVGElement>(FRAGMENT_SELECTOR),
      )

      scatterTargetsRef.current = fragmentElements.map((_, index) =>
        getScatterTarget(index),
      )

      const drawables = createDrawable(DRAW_SELECTOR)

      animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: 2000,
        delay: stagger(55, { start: 80 }),
        ease: 'inOut(3)',
      })

      idlePulseRef.current = animate(PULSE_SELECTOR, {
        opacity: [{ from: 0.35, to: 0.75 }],
        scale: [{ from: 1, to: 1.03 }],
        duration: 3200,
        delay: stagger(400, { from: 'center' }),
        loop: true,
        alternate: true,
        ease: 'inOut(2)',
      })

      const timeline = createTimeline({
        autoplay: false,
        duration: SCROLL_TIMELINE_MS,
      })

      fragmentElements.forEach((element, index) => {
        const scatter = scatterTargetsRef.current[index]!
        timeline.add(
          element,
          {
            x: [{ from: 0, to: scatter.x }],
            y: [{ from: 0, to: scatter.y }],
            rotate: [{ from: 0, to: scatter.rotate }],
            scale: [{ from: 1, to: scatter.scale }],
            duration: 500,
            delay: stagger(28, { from: index % 2 === 0 ? 'first' : 'last' }),
            ease: 'out(4)',
          },
          0,
        )
      })

      timeline.add(
        fragmentElements,
        {
          opacity: [{ from: 1, to: 0 }],
          duration: 500,
          ease: 'in(2)',
        },
        500,
      )

      timelineRef.current = timeline
      timeline.seek(0, true)
    })

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    applyScrollProgress()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(scrollRaf)
      timelineRef.current = null
      idlePulseRef.current = null
      scope.revert()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden
      className={`diag-hud-root pointer-events-none absolute left-1/2 top-[48%] z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center opacity-10 ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="diag-hud-svg h-[min(92vw,20rem)] w-[min(92vw,20rem)] text-neutral-400 sm:h-[24rem] sm:w-[24rem] lg:h-[28rem] lg:w-[28rem]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="diag-hud-core" style={{ transformOrigin: '100px 100px' }}>
          {RING_FRAGMENTS.map(({ id, r, dash }) => (
            <g
              key={id}
              data-diag-fragment={id}
              className="diag-hud-fragment"
              style={{ transformOrigin: '100px 100px' }}
            >
              <circle
                data-diag-draw
                cx="100"
                cy="100"
                r={r}
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray={dash}
              />
            </g>
          ))}

          {CROSSHAIR_LINES.map(({ id, x1, y1, x2, y2 }) => (
            <g
              key={id}
              data-diag-fragment={id}
              className="diag-hud-fragment"
              style={{ transformOrigin: '100px 100px' }}
            >
              <line
                data-diag-draw
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </g>
          ))}

          {CORNER_PATHS.map(({ id, d }) => (
            <g
              key={id}
              data-diag-fragment={id}
              className="diag-hud-fragment"
              style={{ transformOrigin: '100px 100px' }}
            >
              <path data-diag-draw d={d} stroke="currentColor" strokeWidth="0.5" />
            </g>
          ))}

          {ARC_PATHS.map((d, index) => (
            <g
              key={`arc-${index}`}
              data-diag-pulse
              data-diag-fragment={`arc-${index}`}
              className="diag-hud-fragment"
              style={{ transformOrigin: '100px 100px' }}
            >
              <path d={d} stroke="currentColor" strokeWidth="0.5" />
            </g>
          ))}

          {tickFragments.map((fragment) => fragment.node)}
          {dotFragments.map((fragment) => fragment.node)}
          {hashFragments.map((fragment) => fragment.node)}

          <g
            data-diag-fragment="reticle-outer"
            className="diag-hud-fragment"
            style={{ transformOrigin: '100px 100px' }}
          >
            <circle
              cx="100"
              cy="100"
              r="6"
              stroke="currentColor"
              strokeWidth="0.5"
              className="opacity-50"
            />
          </g>
          <g
            data-diag-fragment="reticle-core"
            className="diag-hud-fragment"
            style={{ transformOrigin: '100px 100px' }}
          >
            <circle cx="100" cy="100" r="2" fill="currentColor" className="opacity-70" />
          </g>
        </g>
      </svg>
    </div>
  )
}
