import compagnonsData from '@/lib/data/lieux-compagnons.json'
import khalifsData from '@/lib/data/lieux-khalifs.json'
import lieuxSaintsData from '@/lib/data/lieux-saints.json'
import type { CompagnonsDataset, KhalifEntry, LieuSaintEntry } from '@/lib/lieux-content'

export function getLieuxSaints(): LieuSaintEntry[] {
  return lieuxSaintsData as LieuSaintEntry[]
}

export function getKhalifs(): KhalifEntry[] {
  return khalifsData as KhalifEntry[]
}

export function getCompagnons(): CompagnonsDataset {
  return compagnonsData as CompagnonsDataset
}
