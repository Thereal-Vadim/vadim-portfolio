import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { GrossGrowthSection } from "@/components/sections/GrossGrowthSection";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "GrossGrowth",
  description:
    "GrossGrowth case study: a finance tracker for web, iOS, and Android. One visual language, motion that leads the next step, and themes that change the mood without changing the logic. Designed and built by Vadim Filatov, 2025.",
  path: "/work/grossgrowth",
});

export default function GrossGrowthPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "GrossGrowth", path: "/work/grossgrowth" },
        ])}
      />
      <GrossGrowthSection />
      <Footer />
    </>
  );
}
