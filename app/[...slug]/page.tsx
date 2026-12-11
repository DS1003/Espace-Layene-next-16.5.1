import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSitePage, getStaticSiteParams } from '@/components/site-architecture'
import { StructuredPage } from '@/components/structured-page'

type PageProps = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticSiteParams()
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const route = getSitePage(slug)
  if (!route) return {}

  return {
    title: `${route.node.label.FR} — Espace Layène`,
    description: `Rubrique ${route.node.label.FR} du site Espace Layène.`,
    // Re-enable indexing once each rubrique has published editorial content.
    robots: { index: false, follow: true },
  }
}

export default async function StructuredRoute({ params }: PageProps) {
  const { slug } = await params
  const route = getSitePage(slug)
  if (!route) notFound()

  return <StructuredPage route={route} />
}
