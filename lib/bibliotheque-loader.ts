import sermonsMahdiData from '@/lib/data/biblio-sermons-mahdi.json'
import sermonsMessieData from '@/lib/data/biblio-sermons-messie.json'
import enseignementsData from '@/lib/data/biblio-enseignements.json'
import type { BiblioEnseignement, BiblioSermon } from '@/lib/bibliotheque-content'

export function getSermonsMahdi(): BiblioSermon[] {
  return sermonsMahdiData as BiblioSermon[]
}

export function getSermonsMessie(): BiblioSermon[] {
  return sermonsMessieData as BiblioSermon[]
}

export function getEnseignements(): BiblioEnseignement[] {
  return enseignementsData as BiblioEnseignement[]
}
