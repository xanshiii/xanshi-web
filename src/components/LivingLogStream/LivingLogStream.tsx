import { useCallback, useEffect, useRef, useState } from 'react'
import { createInitialLines, createLogLine } from './logLines'

const MAX_VISIBLE_LINES = 48
const INITIAL_LINE_COUNT = 22
const MIN_APPEND_MS = 400
const MAX_APPEND_MS = 1200
const SCROLL_LERP = 0.12
const CHARS_PER_SECOND = 140

const FADE_MASK =
  'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)'

type StreamLine = {
  id: string
  text: string
  revealed: number
}

function randomAppendDelay(): number {
  return MIN_APPEND_MS + Math.random() * (MAX_APPEND_MS - MIN_APPEND_MS)
}

function createStreamLine(text: string, fullyRevealed: boolean): StreamLine {
  return {
    id: crypto.randomUUID(),
    text,
    revealed: fullyRevealed ? text.length : 0,
  }
}

function logLineTone(text: string): string {
  if (text.startsWith('[ OK ]')) {
    return 'text-emerald-400 [text-shadow:0_0_14px_rgba(52,211,153,0.45)]'
  }
  if (text.includes(': RX ') || text.includes('proto=')) {
    return 'text-cyan-400 [text-shadow:0_0_14px_rgba(34,211,238,0.4)]'
  }
  if (text.startsWith('xanshi@')) {
    return 'text-violet-300 [text-shadow:0_0_14px_rgba(196,181,253,0.35)]'
  }
  if (text.startsWith('[')) {
    return 'text-amber-200/90 [text-shadow:0_0_12px_rgba(251,191,36,0.25)]'
  }
  return 'text-zinc-300 [text-shadow:0_0_10px_rgba(212,212,216,0.2)]'
}

type LogLineProps = {
  line: StreamLine
}

function LogLine({ line }: LogLineProps) {
  const { text, revealed } = line
  const isTyping = revealed < text.length
  const visible = text.slice(0, revealed)

  return (
    <p className={`whitespace-pre-wrap break-all leading-[1.7] ${logLineTone(text)}`}>
      {visible}
      {isTyping ? (
        <span
          aria-hidden
          className="ml-px inline-block w-[0.55em] animate-pulse bg-current align-[-0.05em] opacity-90"
        >
          &nbsp;
        </span>
      ) : null}
    </p>
  )
}

type LogStreamColumnProps = {
  lines: StreamLine[]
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
        className="px-5 py-8 font-mono text-xs will-change-transform sm:text-sm"
      >
        {lines.map((line) => (
          <LogLine key={line.id} line={line} />
        ))}
      </div>
    </div>
  )
}

function hasLineTyping(lines: StreamLine[]): boolean {
  return lines.some((line) => line.revealed < line.text.length)
}

export function LivingLogStream() {
  const [lines, setLines] = useState<StreamLine[]>(() =>
    createInitialLines(INITIAL_LINE_COUNT).map((text) => createStreamLine(text, true)),
  )
  const primaryViewportRef = useRef<HTMLDivElement>(null)
  const primaryContentRef = useRef<HTMLDivElement>(null)
  const scrollOffsetRef = useRef(0)
  const targetScrollRef = useRef(0)
  const lastTypeTickRef = useRef(0)

  const appendLine = useCallback(() => {
    setLines((previous) => {
      const next = [...previous, createStreamLine(createLogLine(), false)]
      return next.length > MAX_VISIBLE_LINES
        ? next.slice(next.length - MAX_VISIBLE_LINES)
        : next
    })
  }, [])

  useEffect(() => {
    let frameId = 0

    const tick = (now: number) => {
      if (!lastTypeTickRef.current) {
        lastTypeTickRef.current = now
      }

      const elapsed = now - lastTypeTickRef.current
      lastTypeTickRef.current = now
      const charsToReveal = Math.max(1, Math.round((elapsed / 1000) * CHARS_PER_SECOND))

      setLines((previous) => {
        const activeIndex = previous.findIndex((line) => line.revealed < line.text.length)
        if (activeIndex === -1) return previous

        const active = previous[activeIndex]!
        const revealed = Math.min(active.text.length, active.revealed + charsToReveal)

        if (revealed === active.revealed) return previous

        const next = [...previous]
        next[activeIndex] = { ...active, revealed }
        return next
      })

      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [])

  useEffect(() => {
    if (hasLineTyping(lines)) return

    const timeout = setTimeout(appendLine, randomAppendDelay())
    return () => clearTimeout(timeout)
  }, [lines, appendLine])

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
        className="absolute inset-y-0 right-0 w-[min(100%,24rem)] sm:w-[28rem]"
      >
        <LogStreamColumn lines={lines} contentRef={primaryContentRef} className="h-full" />
      </div>

      <div
        className="absolute inset-y-0 left-0 hidden w-80 opacity-50 lg:block"
        style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
      >
        <div className="h-full scale-x-[-1]">
          <LogStreamColumn lines={mirroredLines} className="h-full" />
        </div>
      </div>

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(105deg, transparent 35%, rgba(34,211,238,0.06) 50%, transparent 65%)',
        }}
      />
    </div>
  )
}
