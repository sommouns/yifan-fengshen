import { useState, useEffect, useCallback } from 'react'

export interface ActiveTimer {
  id: string
  label: string
  totalSeconds: number
  remainingSeconds: number
  running: boolean
  done: boolean
}

function playChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const notes = [587.33, 880, 1174.66] // D5 - A5 - D6 warm chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.18, ctx.currentTime + idx * 0.16)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.65)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(ctx.currentTime + idx * 0.16)
      osc.stop(ctx.currentTime + idx * 0.16 + 0.7)
    })
  } catch {
    // Audio playback blocked
  }
}

export function useTimers() {
  const [timers, setTimers] = useState<ActiveTimer[]>([])

  useEffect(() => {
    const hasRunning = timers.some((t) => t.running && t.remainingSeconds > 0)
    if (!hasRunning) return

    const interval = window.setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (!t.running || t.remainingSeconds <= 0) return t
          const next = t.remainingSeconds - 1
          if (next === 0) {
            playChime()
            return { ...t, remainingSeconds: 0, running: false, done: true }
          }
          return { ...t, remainingSeconds: next }
        })
      )
    }, 1000)

    return () => window.clearInterval(interval)
  }, [timers])

  const startTimer = useCallback((id: string, label: string, minutes: number) => {
    const totalSeconds = Math.max(10, Math.round(minutes * 60))
    setTimers((prev) => {
      const existing = prev.find((t) => t.id === id)
      if (existing) {
        return prev.map((t) =>
          t.id === id
            ? {
                ...t,
                remainingSeconds: t.done ? totalSeconds : t.remainingSeconds,
                running: true,
                done: false,
              }
            : t
        )
      }
      return [
        ...prev,
        { id, label, totalSeconds, remainingSeconds: totalSeconds, running: true, done: false },
      ]
    })
  }, [])

  const toggleTimer = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, running: !t.running, done: false } : t))
    )
  }, [])

  const resetTimer = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, remainingSeconds: t.totalSeconds, running: false, done: false } : t
      )
    )
  }, [])

  const removeTimer = useCallback((id: string) => {
    setTimers((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return { timers, startTimer, toggleTimer, resetTimer, removeTimer }
}

export function formatTimerSeconds(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}
