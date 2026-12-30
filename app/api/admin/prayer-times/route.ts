import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { isDatabaseConfigured } from '@/lib/db'
import {
  getYoffPrayerSchedule,
  updateYoffPrayerSchedule,
  validatePrayerScheduleInput,
} from '@/lib/prayer-schedule-db'
import {
  jsonNoStore,
  logAdminAudit,
  readJsonBodyWithLimit,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  try {
    const schedule = await getYoffPrayerSchedule()
    return jsonNoStore({ schedule })
  } catch (err) {
    console.error('[GET /api/admin/prayer-times]', err)
    return jsonNoStore(
      { error: 'Impossible de charger les horaires de prière.' },
      { status: 500 },
    )
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  if (!isDatabaseConfigured()) {
    return jsonNoStore(
      { error: 'Base de données non configurée (DATABASE_URL manquant).' },
      { status: 503 },
    )
  }

  const parsed = await readJsonBodyWithLimit(request, 8192)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  const validated = validatePrayerScheduleInput(parsed.data)
  if (!validated.ok) {
    return jsonNoStore({ error: validated.error }, { status: 400 })
  }

  try {
    const schedule = await updateYoffPrayerSchedule(validated.data)

    await logAdminAudit({
      action: 'prayer_schedule.update',
      resourceType: 'prayer_schedule',
      resourceId: 'yoff',
      ipHash: guard.ipHash,
      meta: {
        gregorian: schedule.gregorian,
        hijriWolof: schedule.hijriWolof,
        fajr: schedule.fajr.time,
        dhuhr: schedule.dhuhr.time,
        asr: schedule.asr.time,
        maghrib: schedule.maghrib.time,
        isha: schedule.isha.time,
      },
    })

    revalidatePath('/')
    revalidatePath('/horaires-priere')
    revalidatePath('/api/prayer-times')
    revalidatePath('/admin/horaires-priere')

    return jsonNoStore({ schedule })
  } catch (err) {
    console.error('[PUT /api/admin/prayer-times]', err)
    return jsonNoStore(
      { error: 'Erreur lors de la sauvegarde des horaires de prière.' },
      { status: 500 },
    )
  }
}
