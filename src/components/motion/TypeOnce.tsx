import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './useMotionPreference'


/**
 * Печать текста «в реальном темпе» — один раз, при монтировании.
 * Полный текст остаётся в потоке (visibility: hidden), поэтому баббл
 * не меняет высоту по мере набора; напечатанная часть лежит поверх.
 * `onDone` — сигнал для последующих чипов распознавания.
 */
export function TypeOnce({
  text,
  speed = 20,
  startDelay = 350,
  onDone,
}: {
  text: string
  speed?: number
  startDelay?: number
  onDone?: () => void
}) {
  const reduceMotion = usePrefersReducedMotion()
  const [count, setCount] = useState(0)
  const doneRef = useRef(false)

  const finish = () => {
    if (!doneRef.current) {
      doneRef.current = true
      onDone?.()
    }
  }
  const finishRef = useRef(finish)
  finishRef.current = finish

  useEffect(() => {
    if (reduceMotion) {
      setCount(text.length)
      finishRef.current()
      return
    }

    let timer = 0
    let index = 0
    const start = window.setTimeout(function tick() {
      index += 1
      setCount(index)
      if (index < text.length) {
        timer = window.setTimeout(tick, speed)
      } else {
        finishRef.current()
      }
    }, startDelay)

    return () => {
      window.clearTimeout(start)
      window.clearTimeout(timer)
    }
  }, [text, speed, startDelay, reduceMotion])

  const isTyping = count < text.length

  return (
    <span aria-label={text} style={{ position: 'relative', display: 'block' }}>
      <span aria-hidden="true" style={{ visibility: 'hidden' }}>
        {text}
      </span>
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        {text.slice(0, count)}
        {isTyping ? (
          <span
            style={{
              display: 'inline-block',
              width: '1px',
              height: '1em',
              marginLeft: '2px',
              background: 'currentColor',
              verticalAlign: 'text-bottom',
              animation: 'aigram-caret 900ms steps(2, start) infinite',
            }}
          />
        ) : null}
      </span>
    </span>
  )
}
