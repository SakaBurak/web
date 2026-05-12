import * as React from "react";

interface Props {
  siteUrl: string;
  name: string;
  tagline: string;
}

export function OrganizationJsonLd({ siteUrl, name, tagline }: Props) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    alternateName: "KaleSec",
    url: siteUrl,
    logo: `${siteUrl}/images/brand/logo-512.png`,
    slogan: tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kayseri",
      addressCountry: "TR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "hello@kalesec.com",
        contactType: "customer support",
        areaServed: ["TR", "EU"],
        availableLanguage: ["tr", "en"],
      },
    ],
    sameAs: [
      "https://linkedin.com/company/kalesec",
      "https://twitter.com/kalesec",
      "https://github.com/kalesec",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
