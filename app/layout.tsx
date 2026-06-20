import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Formação Body Piercer com Luciana | Aprenda Body Piercing Humanizado",
  description: "Torne-se uma Body Piercer profissional com a formação presencial da Luciana. Aprenda técnica, biossegurança e posicionamento profissional para transformar sua renda.",
  keywords: "body piercing, formação body piercer, curso body piercing, body piercing humanizado, aprender body piercing, profissão body piercer",
  openGraph: {
    title: "Formação Body Piercer com Luciana",
    description: "Aprenda Body Piercing Humanizado e construa uma nova profissão lucrativa com confiança e técnica.",
    type: "website",
    locale: "pt_BR",
    siteName: "Formação Body Piercer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Formação Body Piercer com Luciana",
    description: "Aprenda Body Piercing Humanizado e construa uma nova profissão lucrativa.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Course",
              "name": "Formação Body Piercer Humanizado",
              "description": "Formação presencial completa em body piercing com foco em biossegurança, técnica e atendimento humanizado.",
              "provider": {
                "@type": "Person",
                "name": "Luciana",
                "jobTitle": "Enfermeira e Especialista em Body Piercing"
              },
              "offers": {
                "@type": "Offer",
                "price": "2000",
                "priceCurrency": "BRL",
                "availability": "https://schema.org/InStock"
              }
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
