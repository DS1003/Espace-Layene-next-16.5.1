import { NextResponse } from 'next/server'
import { getYoffPrayerSchedule } from '@/lib/prayer-schedule-db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const schedule = await getYoffPrayerSchedule()
  return NextResponse.json(
    { schedule },
    {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    },
  )
}
