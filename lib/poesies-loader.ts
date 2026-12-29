import poesiesData from '@/lib/poesies-data.json'
import type { PoetPoemFull, PoetSlug } from '@/lib/poesies-content'

const POESIES_BY_POET = poesiesData as Record<PoetSlug, PoetPoemFull[]>

/**
 * Server-side lookup returning only the requested poet's full poem texts and
 * direct audio tracks so the full 252 KB archive is never shipped to unrelated pages.
 */
export function getPoetPoems(slug: PoetSlug): PoetPoemFull[] {
  return POESIES_BY_POET[slug] ?? []
}
