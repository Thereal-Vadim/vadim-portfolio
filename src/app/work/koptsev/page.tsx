import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { KoptsevSection } from "@/components/sections/KoptsevSection";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Koptsev",
  description:
    "Koptsev case study: a studio site for video producer Alen Koptsev. Film-slate preloader, full-frame hero, and a work list whose preview follows the cursor. Designed and built by Vadim Filatov.",
  path: "/work/koptsev",
});

export default function KoptsevPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Koptsev", path: "/work/koptsev" },
        ])}
      />
      <KoptsevSection />
      <Footer />
    </>
  );
}
