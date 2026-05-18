import { animate, createDrawable, createScope, stagger } from 'animejs'
import { useEffect, useRef } from 'react'

type SignalRippleHudProps = {
  className?: string
}

export function SignalRippleHud({ className = '' }: SignalRippleHudProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const scope = createScope({ root }).add(() => {
      const drawables = createDrawable('[data-signal-draw]')

      animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: 2400,
        delay: stagger(85, { start: 120 }),
        ease: 'inOut(3)',
      })

      animate(root.querySelectorAll('[data-signal-pulse]'), {
        opacity: [{ from: 0.12, to: 0.5 }],
        duration: 3600,
        delay: stagger(520, { from: 'center' }),
        loop: true,
        alternate: true,
        ease: 'inOut(2)',
      })

      const rotateTarget = root.querySelector('[data-signal-rotate]')
      if (rotateTarget) {
        animate(rotateTarget, {
          rotate: 360,
          duration: 90000,
          loop: true,
          ease: 'linear',
        })
      }
    })

    return () => scope.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden
      className={`pointer-events-none absolute left-1/2 top-[48%] z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center opacity-70 ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-[min(92vw,20rem)] w-[min(92vw,20rem)] text-neutral-400 sm:h-[24rem] sm:w-[24rem] lg:h-[28rem] lg:w-[28rem]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g data-signal-rotate style={{ transformOrigin: '100px 100px' }}>
          {Array.from({ length: 12 }, (_, index) => {
            const angle = (index / 12) * Math.PI * 2
            const x1 = 100 + Math.cos(angle) * 84
            const y1 = 100 + Math.sin(angle) * 84
            const x2 = 100 + Math.cos(angle) * 90
            const y2 = 100 + Math.sin(angle) * 90
            return (
              <line
                key={`tick-${index}`}
                data-signal-draw
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            )
          })}
        </g>

        <circle
          data-signal-draw
          cx="100"
          cy="100"
          r="88"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <circle
          data-signal-draw
          cx="100"
          cy="100"
          r="72"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="4 6"
        />
        <circle
          data-signal-draw
          cx="100"
          cy="100"
          r="56"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <circle
          data-signal-draw
          cx="100"
          cy="100"
          r="40"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="2 5"
        />

        <line data-signal-draw x1="100" y1="14" x2="100" y2="34" stroke="currentColor" strokeWidth="0.5" />
        <line data-signal-draw x1="100" y1="166" x2="100" y2="186" stroke="currentColor" strokeWidth="0.5" />
        <line data-signal-draw x1="14" y1="100" x2="34" y2="100" stroke="currentColor" strokeWidth="0.5" />
        <line data-signal-draw x1="166" y1="100" x2="186" y2="100" stroke="currentColor" strokeWidth="0.5" />

        <path
          data-signal-draw
          d="M 32 32 L 32 48 L 48 48"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <path
          data-signal-draw
          d="M 168 32 L 168 48 L 152 48"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <path
          data-signal-draw
          d="M 32 168 L 32 152 L 48 152"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <path
          data-signal-draw
          d="M 168 168 L 168 152 L 152 152"
          stroke="currentColor"
          strokeWidth="0.5"
        />

        <g data-signal-pulse>
          <path
            d="M 100 24 A 76 76 0 0 1 176 100"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </g>
        <g data-signal-pulse>
          <path
            d="M 176 100 A 76 76 0 0 1 100 176"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </g>
        <g data-signal-pulse>
          <path
            d="M 100 176 A 76 76 0 0 1 24 100"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </g>
        <g data-signal-pulse>
          <path
            d="M 24 100 A 76 76 0 0 1 100 24"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </g>

        <circle cx="100" cy="100" r="2" fill="currentColor" className="opacity-60" />
        <circle cx="100" cy="100" r="6" stroke="currentColor" strokeWidth="0.5" className="opacity-40" />
      </svg>
    </div>
  )
}
