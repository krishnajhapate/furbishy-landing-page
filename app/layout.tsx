import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Load Playfair Display for elegant headings (luxury interior design aesthetic)
const playfairDisplay = Playfair_Display({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

// Load Inter for clean,  modern body text
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Luxury Interior Design Bangalore & Hyderabad | 30L+ Bespoke Homes | Furbishy",
  description: "Transform your villa with award-winning bespoke interior design. Featured 4x in Architectural Digest. Full-service luxury interiors from ₹30L+. Book free consultation.",
  keywords: "luxury interior design, bespoke interiors, villa design, bangalore interior designer, hyderabad interior designer, luxury home design, architectural digest",
  authors: [{ name: "Furbishy Bespoke Interiors" }],
  openGraph: {
    title: "Furbishy | Bespoke Luxury Interior Design",
    description: "Transform your villa with award-winning bespoke interior design. Featured 4x in Architectural Digest.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://furbishy.com",
    siteName: "Furbishy Interiors",
    images: [
      {
        url: "https://static.wixstatic.com/media/7b2345_b743c16bad114930a5e82c188fe2fbfe~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_90/BarArea.jpg",
        width: 1200,
        height: 630,
        alt: "Luxurious Villa Interior by Furbishy",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furbishy | Bespoke Luxury Interior Design",
    description: "Transform your villa with award-winning bespoke interior design.",
    images: ["https://static.wixstatic.com/media/7b2345_b743c16bad114930a5e82c188fe2fbfe~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_90/BarArea.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add Google verification meta tag when available
    // google: 'your-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Meta Pixel Code (uncomment when ready) */}
        {/* {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
            }}
          />
        )} */}

        {/* Google Analytics (uncomment when ready) */}
        {/* {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )} */}

        {/* Structured Data - LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Furbishy Bespoke Interiors",
              "image": "https://static.wixstatic.com/media/7b2345_b743c16bad114930a5e82c188fe2fbfe~mv2.jpg",
              "description": "Award-winning luxury interior design firm specializing in bespoke villa and high-end residential interiors in Bangalore and Hyderabad.",
              "address": [
                {
                  "@type": "PostalAddress",
                  "streetAddress": "100 Feet Road, Koramangala 4th Block",
                  "addressLocality": "Bangalore",
                  "addressRegion": "Karnataka",
                  "postalCode": "560034",
                  "addressCountry": "IN"
                },
                {
                  "@type": "PostalAddress",
                  "streetAddress": "Road No. 36, Jubilee Hills",
                  "addressLocality": "Hyderabad",
                  "addressRegion": "Telangana",
                  "postalCode": "500033",
                  "addressCountry": "IN"
                }
              ],
              "priceRange": "₹₹₹₹",
              "telephone": "+91-98765-43210",
              "email": "hello@furbishy.com",
              "url": process.env.NEXT_PUBLIC_SITE_URL || "https://furbishy.com",
              "areaServed": ["Bangalore", "Hyderabad"],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Interior Design Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Bespoke Villa Interior Design"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Luxury Apartment Interior Design"
                    }
                  }
                ]
              }
            }),
          }}
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
