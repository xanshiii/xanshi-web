import { useEffect, useRef, useState } from 'react'
import { createInitialLines, createLogLine } from './logLines'

const MAX_VISIBLE_LINES = 48
const INITIAL_LINE_COUNT = 22
const MIN_APPEND_MS = 750
const MAX_APPEND_MS = 2200
const SCROLL_LERP = 0.12

const FADE_MASK =
  'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)'

function randomAppendDelay(): number {
  return MIN_APPEND_MS + Math.random() * (MAX_APPEND_MS - MIN_APPEND_MS)
}

type LogLineProps = {
  text: string
}

function LogLine({ text }: LogLineProps) {
  const isOk = text.startsWith('[ OK ]')

  return (
    <p
      className={`whitespace-pre-wrap break-all leading-[1.65] ${
        isOk ? 'text-emerald-600/80' : 'text-zinc-500/90'
      }`}
    >
      {text}
    </p>
  )
}

type LogStreamColumnProps = {
  lines: string[]
  contentRef?: React.RefObject<HTMLDivElement | null>
  className?: string
}

function LogStreamColumn({ lines, contentRef, className = '' }: LogStreamColumnProps) {
  return (
    <div
      className={`h-full overflow-hidden ${className}`}
      style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
    >
      <div
        ref={contentRef}
        className="px-4 py-8 font-mono text-[10px] will-change-transform sm:text-[11px]"
      >
        {lines.map((line, index) => (
          <LogLine key={`${index}-${line.slice(0, 32)}`} text={line} />
        ))}
      </div>
    </div>
  )
}

export function LivingLogStream() {
  const [lines, setLines] = useState(() => createInitialLines(INITIAL_LINE_COUNT))
  const primaryViewportRef = useRef<HTMLDivElement>(null)
  const primaryContentRef = useRef<HTMLDivElement>(null)
  const scrollOffsetRef = useRef(0)
  const targetScrollRef = useRef(0)

  useEffect(() => {
    let appendTimeout: ReturnType<typeof setTimeout>

    const scheduleAppend = () => {
      appendTimeout = setTimeout(() => {
        setLines((previous) => {
          const next = [...previous, createLogLine()]
          return next.length > MAX_VISIBLE_LINES
            ? next.slice(next.length - MAX_VISIBLE_LINES)
            : next
        })
        scheduleAppend()
      }, randomAppendDelay())
    }

    scheduleAppend()
    return () => clearTimeout(appendTimeout)
  }, [])

  useEffect(() => {
    const content = primaryContentRef.current
    const viewport = primaryViewportRef.current
    if (!content || !viewport) return

    const updateTarget = () => {
      const overflow = Math.max(0, content.scrollHeight - viewport.clientHeight)
      targetScrollRef.current = -overflow
    }

    updateTarget()

    const resizeObserver = new ResizeObserver(updateTarget)
    resizeObserver.observe(content)
    resizeObserver.observe(viewport)

    return () => resizeObserver.disconnect()
  }, [lines])

  useEffect(() => {
    const content = primaryContentRef.current
    if (!content) return

    let frameId = 0

    const tick = () => {
      const delta = targetScrollRef.current - scrollOffsetRef.current

      if (Math.abs(delta) > 0.2) {
        scrollOffsetRef.current += delta * SCROLL_LERP
        content.style.transform = `translate3d(0, ${scrollOffsetRef.current}px, 0)`
      }

      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [])

  const mirroredLines = lines.slice(Math.floor(lines.length / 3))

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[9] overflow-hidden select-none"
    >
      <div
        ref={primaryViewportRef}
        className="absolute inset-y-0 right-0 w-[min(100%,22rem)] opacity-[0.04] sm:w-96"
      >
        <LogStreamColumn lines={lines} contentRef={primaryContentRef} className="h-full" />
      </div>

      <div
        className="absolute inset-y-0 left-0 hidden w-72 opacity-[0.018] lg:block"
        style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
      >
        <div className="h-full scale-x-[-1]">
          <LogStreamColumn lines={mirroredLines} className="h-full" />
        </div>
      </div>

      <div
        className="absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage:
            'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)',
        }}
      />
    </div>
  )
}
