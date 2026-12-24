import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { LaRoseSection } from "@/components/sections/LaRoseSection";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "LaRose432",
  description:
    "LaRose432 case study: a lounge site for a Barcelona mixology bar. Botanical flavor map and a scrolling cocktail menu. Designed and built by Vadim Filatov, live at larose432.com.",
  path: "/work/larose432",
});

export default function LaRosePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "LaRose432", path: "/work/larose432" },
        ])}
      />
      <LaRoseSection />
      <Footer />
    </>
  );
}
