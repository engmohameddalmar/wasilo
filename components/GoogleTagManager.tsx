
"use client";

import Script from "next/script";

export default function GoogleTagManager() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-WRZB325V"
        strategy="afterInteractive"
      />

      <Script id="google-tag-manager">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}
