import { FC } from 'react'

interface OrganizationData {
  "@context": string
  "@type": string
  name: string
  url: string
  logo: string
  description: string
  foundingDate?: string
  address?: {
    "@type": string
    streetAddress?: string
    addressLocality?: string
    addressRegion?: string
    postalCode?: string
    addressCountry?: string
  }
  contactPoint?: {
    "@type": string
    contactType: string
    email?: string
    telephone?: string
  }
  sameAs?: string[]
}

interface WebsiteData {
  "@context": string
  "@type": string
  name: string
  url: string
  description: string
  publisher: {
    "@type": string
    name: string
    logo: string
  }
  potentialAction?: {
    "@type": string
    target: string
    "query-input": string
  }
}

interface ServiceData {
  "@context": string
  "@type": string
  name: string
  description: string
  provider: {
    "@type": string
    name: string
    url: string
  }
  areaServed?: string[]
  serviceType?: string
  url?: string
}

interface StructuredDataProps {
  data: OrganizationData | WebsiteData | ServiceData | Record<string, unknown>
}

const StructuredData: FC<StructuredDataProps> = ({ data }) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data, null, 2)
      }}
    />
  )
}

// Pre-defined structured data generators
export const generateOrganizationData = (): OrganizationData => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Orbytx",
  url: "https://orbytx.com",
  logo: "https://orbytx.com/Images/logo.svg",
  description: "Orbytx delivers cutting-edge digital solutions, innovative technology services, and transformative business strategies.",
  foundingDate: "2023",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    email: "info@orbytx.com"
  },
  sameAs: [
    "https://linkedin.com/company/orbytx",
    "https://twitter.com/orbytx",
    "https://github.com/orbytx"
  ]
})

export const generateWebsiteData = (): WebsiteData => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Orbytx",
  url: "https://orbytx.com",
  description: "Revolutionary Digital Solutions & Innovation",
  publisher: {
    "@type": "Organization",
    name: "Orbytx",
    logo: "https://orbytx.com/Images/logo.svg"
  },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://orbytx.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
})

export const generateServiceData = (serviceName: string, serviceDescription: string, serviceUrl?: string): ServiceData => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: serviceName,
  description: serviceDescription,
  provider: {
    "@type": "Organization",
    name: "Orbytx",
    url: "https://orbytx.com"
  },
  areaServed: ["Worldwide"],
  serviceType: "Digital Services",
  url: serviceUrl
})

export default StructuredData 