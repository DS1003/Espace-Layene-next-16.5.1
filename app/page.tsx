import { HomePage } from '@/components/home-page'
import { listPublishedArticles } from '@/lib/articles'

export const revalidate = 60

export default async function Page() {
  let latestArticles: Awaited<ReturnType<typeof listPublishedArticles>> = []
  try {
    latestArticles = await listPublishedArticles({ limit: 8 })
  } catch (err) {
    console.error('[HomePage] Failed to load published articles:', err)
  }

  return <HomePage latestArticles={latestArticles} />
}
