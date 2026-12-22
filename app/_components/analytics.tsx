import Script from "next/script";

import { ANALYTICS_ID } from "@/lib/site";

export function Analytics() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`} />
      <Script id="analytics">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${ANALYTICS_ID}");`}
      </Script>
    </>
  );
}
