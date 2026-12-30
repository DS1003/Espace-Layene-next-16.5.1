type JsonLdProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>>
}

/**
 * Renders Schema.org JSON-LD safely inside a native script tag,
 * escaping "<" to prevent script breakout / XSS.
 */
export function JsonLd({ data }: JsonLdProps) {
  const payload = JSON.stringify(data).replace(/</g, '\\u003c')
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  )
}
