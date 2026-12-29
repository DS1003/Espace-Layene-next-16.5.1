'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  YOFF_OFFICIAL_SCHEDULE_REF,
  type YoffPrayerSchedule,
} from '@/lib/prayer-times'

export const PRAYER_SCHEDULE_UPDATED_EVENT = 'espace-layene-prayer-schedule-updated'

type PrayerScheduleContextValue = {
  schedule: YoffPrayerSchedule
  refreshSchedule: () => Promise<void>
}

const PrayerScheduleContext = createContext<PrayerScheduleContextValue>({
  schedule: YOFF_OFFICIAL_SCHEDULE_REF,
  refreshSchedule: async () => {},
})

export function PrayerScheduleProvider({
  initialSchedule,
  children,
}: {
  initialSchedule?: YoffPrayerSchedule
  children: ReactNode
}) {
  const [schedule, setSchedule] = useState<YoffPrayerSchedule>(
    initialSchedule ?? YOFF_OFFICIAL_SCHEDULE_REF,
  )

  const refreshSchedule = useCallback(async () => {
    try {
      const res = await fetch('/api/prayer-times', { cache: 'no-store' })
      if (!res.ok) return
      const payload = (await res.json()) as { schedule?: YoffPrayerSchedule }
      if (payload.schedule && payload.schedule.fajr?.time) {
        setSchedule(payload.schedule)
      }
    } catch {
      // Keep current/fallback schedule on transient network errors.
    }
  }, [])

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      void refreshSchedule()
    })

    const onUpdated = (event: Event) => {
      const custom = event as CustomEvent<YoffPrayerSchedule>
      if (custom.detail && custom.detail.fajr?.time) {
        setSchedule(custom.detail)
      } else {
        void refreshSchedule()
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void refreshSchedule()
      }
    }

    window.addEventListener(PRAYER_SCHEDULE_UPDATED_EVENT, onUpdated)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener(PRAYER_SCHEDULE_UPDATED_EVENT, onUpdated)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [refreshSchedule])

  return (
    <PrayerScheduleContext.Provider value={{ schedule, refreshSchedule }}>
      {children}
    </PrayerScheduleContext.Provider>
  )
}

export function usePrayerSchedule(): YoffPrayerSchedule {
  return useContext(PrayerScheduleContext).schedule
}
