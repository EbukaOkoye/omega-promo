import type { Metadata } from "next";
import "./globals.css"; // Global styles
import Script from "next/script";

export const metadata: Metadata = {
  title: "Omega Speedmaster | Exclusive Flash Sale",
  description:
    "The watch that commands respect. Claim your ₦20,000 discount and free premium bracelet today.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-bg-theme text-white font-sans">
      <head>
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '698979813239103');
            fbq('track', 'PageView');
            </script>
            <noscript><img height="1" width="1" style="display:none"
            src="https://www.facebook.com/tr?id=698979813239103&ev=PageView&noscript=1"
            />
          `}
        </Script>
      </head>
      <body
        className="antialiased selection:bg-gold selection:text-black"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
