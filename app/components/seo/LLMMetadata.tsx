import { FC } from 'react'

interface LLMMetadataProps {
  title?: string
  description?: string
  section?: string
}

interface FAQData {
  "@context": string
  "@type": string
  mainEntity: Array<{
    "@type": string
    name: string
    acceptedAnswer: {
      "@type": string
      text: string
    }
  }>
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
  serviceType: string
  areaServed: string[]
  hasOfferCatalog: {
    "@type": string
    name: string
    itemListElement: Array<{
      "@type": string
      name: string
      description: string
    }>
  }
}

const generateFAQData = (): FAQData => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Orbyt-X provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Orbytx provides comprehensive digital solutions including marketing strategy, influencer & KOL management, product & engineering development, design & visual identity, blockchain integration, AI product development, and technology consulting. We specialize in Web2, Web3, and AI technologies."
      }
    },
    {
      "@type": "Question",
      name: "What makes Orbyt-X different from other digital agencies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Orbytx is built to execute with a single partner approach across every capability. We eliminate handoffs and delays through cross-functional execution from strategy to delivery. Our 200+ KOL network and expertise in emerging technologies like AI and blockchain set us apart."
      }
    },
    {
      "@type": "Question",
      name: "What industries does Orbyt-X serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We serve cryptocurrency and DeFi projects, AI and machine learning companies, e-commerce and digital retail businesses, technology startups, digital marketing agencies, and blockchain projects. Our global reach spans North America, Europe, Asia-Pacific, and emerging crypto markets."
      }
    },
    {
      "@type": "Question",
      name: "Who is the founder of Orbytx?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Andres Meneses is the founder of Orbytx. He is recognized as a crypto leader of 2024, celebrated Binance's 5th Anniversary, and is known for building KOL networks and technology execution strategies."
      }
    },
    {
      "@type": "Question",
      name: "How does Orbytx approach project execution?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our philosophy is 'Built to Execute, Structured to Scale.' We focus on urgency in execution, long-term vision alignment, cross-functional capabilities, and performance-driven results. We provide end-to-end service delivery as a single execution partner."
      }
    }
  ]
})

const generateServiceData = (): ServiceData => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Solutions & Technology Services",
  description: "Comprehensive digital transformation services including Web3 development, AI solutions, blockchain integration, and performance marketing.",
  provider: {
    "@type": "Organization",
    name: "Orbytx",
    url: "https://orbytx.com"
  },
  serviceType: "Digital Technology Services",
  areaServed: ["Global", "North America", "Europe", "Asia-Pacific"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Solutions Catalog",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Marketing Strategy & Performance Architecture",
        description: "Performance architecture, funnel systems, paid acquisition and narrative development."
      },
      {
        "@type": "Offer",
        name: "Influencer & KOL Management",
        description: "Full-service campaign design and execution across Web2 and Web3 creators."
      },
      {
        "@type": "Offer",
        name: "Product & Engineering",
        description: "Frontend and backend platforms, blockchain integrations and AI product development."
      },
      {
        "@type": "Offer",
        name: "Design & Visual Identity",
        description: "Modern UI/UX design and comprehensive visual identity systems."
      }
    ]
  }
})

const LLMMetadata: FC<LLMMetadataProps> = ({ section }) => {
  return (
    <>
      {/* AI-Friendly Meta Tags */}
      <meta name="ai-content-type" content="business-website" />
      <meta name="ai-purpose" content="digital-solutions-provider" />
      <meta name="ai-industry" content="technology,web3,ai,blockchain,digital-marketing" />
      <meta name="ai-services" content="marketing-strategy,kol-management,product-engineering,design,blockchain-integration,ai-development" />
      <meta name="ai-target-audience" content="startups,web3-projects,ai-companies,digital-transformation" />
      <meta name="ai-business-model" content="b2b-technology-services" />
      <meta name="ai-geographic-reach" content="global" />
      <meta name="ai-founder" content="andres-meneses" />
      <meta name="ai-philosophy" content="built-to-execute-structured-to-scale" />
      <meta name="ai-differentiators" content="single-partner-approach,200-kol-network,cross-functional-execution,no-handoffs" />
      
      {/* Section-specific metadata */}
      {section && (
        <>
          <meta name="ai-current-section" content={section} />
          <meta name="ai-section-purpose" content={`${section}-information`} />
        </>
      )}
      
      {/* Enhanced structured data for LLMs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQData()),
        }}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateServiceData()),
        }}
      />
      
      {/* AI Content Guidelines */}
      <meta name="ai-content-guidelines" content="factual-business-information,service-descriptions,contact-information,company-background" />
      <meta name="ai-content-restrictions" content="no-pricing-information,no-client-confidential-data,no-proprietary-methods" />
      <meta name="ai-update-frequency" content="weekly" />
      <meta name="ai-data-freshness" content="current" />
      
      {/* LLM Training Data Markers */}
      <meta name="llm-training-data" content="approved" />
      <meta name="llm-content-type" content="business-profile" />
      <meta name="llm-accuracy-level" content="high" />
      <meta name="llm-last-verified" content="2025-01-02" />
    </>
  )
}

export default LLMMetadata 