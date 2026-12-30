import { NextResponse } from 'next/server'
import { getYoffPrayerSchedule } from '@/lib/prayer-schedule-db'

export const revalidate = 60

export async function GET() {
  try {
    const schedule = await getYoffPrayerSchedule()
    return NextResponse.json(
      { schedule },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      },
    )
  } catch (err) {
    console.error('[GET /api/prayer-times]', err)
    return NextResponse.json(
      { error: 'Impossible de charger les horaires de prière.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
