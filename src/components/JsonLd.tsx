interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>
}

/**
 * Universal JSON-LD Component for Next.js App Router (Server Component)
 * Safely serializes schema.org structured data into an application/ld+json script tag.
 * 
 * Usage:
 *   <JsonLd data={getOrganizationSchema()} />
 *   <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />
 */
export default function JsonLd({ data }: JsonLdProps) {
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return null
  }

  // Filter out any empty items from schema arrays
  const cleanData = Array.isArray(data)
    ? data.filter(item => Boolean(item) && Object.keys(item).length > 0)
    : data

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(cleanData)
      }}
    />
  )
}
