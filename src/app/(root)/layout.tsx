import type { Metadata, Viewport } from "next";
import { site } from "@config/site";
import { theme } from "@config/theme";
import { fontVariables } from "@/lib/fonts";
import { LANGUAGE_KEY } from "@/lib/language-key";
import { themeStyle } from "@/lib/site";
import "../globals.css";

/**
 * Sends visitors from the bare address (yoursite.org/) to /en/ or /zh/.
 * It uses the language they picked before, or Chinese if their phone or
 * browser is set to Chinese. Without JavaScript, the page shows two buttons.
 */
const redirectScript = `(function(){try{var l=null;try{l=localStorage.getItem(${JSON.stringify(
  LANGUAGE_KEY,
)})}catch(e){}if(l!=="en"&&l!=="zh"){var n=(navigator.languages&&navigator.languages[0])||navigator.language||"";l=/^zh/i.test(n)?"zh":"en"}location.replace("/"+l+"/"+location.search+location.hash)}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name.en} | English · 中文`,
  description: site.description.en,
  alternates: {
    canonical: "/en/",
    languages: { en: "/en/", "zh-Hans": "/zh/", "x-default": "/en/" },
  },
};

export const viewport: Viewport = {
  themeColor: theme.navy,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} style={themeStyle()}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      </head>
      <body className="on-navy bg-navy text-white">{children}</body>
    </html>
  );
}
