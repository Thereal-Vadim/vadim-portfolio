import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { AmberSection } from "@/components/sections/AmberSection";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Amber",
  description:
    "Amber case study: end-to-end UX/UI design and Next.js + Firebase real-time coordination app for event crews, with Mapbox GPS tracking, schedule builder, QR onboarding, and dark/light themes.",
  path: "/work/amber",
});

export default function AmberPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Amber", path: "/work/amber" },
        ])}
      />
      <AmberSection />
      <Footer />
    </>
  );
}
