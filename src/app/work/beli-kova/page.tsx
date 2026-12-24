import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { BeliKovaSection } from "@/components/sections/BeliKovaSection";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Beli.Kova",
  description:
    "Beli.Kova case study: a fashion and editorial photography site for Diana Belikova. Camera preloader, 3D gallery, and project pages. Designed and built by Vadim Filatov, live at belikova.site.",
  path: "/work/beli-kova",
});

export default function BeliKovaPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Beli.Kova", path: "/work/beli-kova" },
        ])}
      />
      <BeliKovaSection />
      <Footer />
    </>
  );
}
