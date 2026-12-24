import Image from "next/image";
import { laRosePage } from "@/data/content";
import { ButtonLink } from "@/components/ui/ButtonLink";

function RichText({ value }: { value: string }) {
  const parts = value.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>;
    }

    return <span key={`${part}-${index}`}>{part}</span>;
  });
}

function BrowserFrame({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <figure className="fa-browser">
      <div className="fa-browser-bar" aria-hidden="true">
        <span className="fa-browser-dot" />
        <span className="fa-browser-dot" />
        <span className="fa-browser-dot" />
        <span className="fa-browser-url">{label}</span>
      </div>
      <div className="fa-browser-screen">{children}</div>
    </figure>
  );
}

export function LaRoseSection() {
  const page = laRosePage;

  return (
    <article>
      <section data-scroll="light" className="work-page-hero larose-hero">
        <div className="work-page-hero-stage">
          <Image
            src={page.hero.photo}
            alt={page.hero.photoAlt}
            width={page.hero.width}
            height={page.hero.height}
            priority
            className="larose-hero-photo"
            sizes="100vw"
          />
        </div>
      </section>

      <section
        data-scroll="light"
        className="theme-light bg-[var(--color-background)] text-[var(--color-text)]"
      >
        <div className="work-page-intro">
          <div className="work-page-intro-head">
            <h1 className="heading-h1">{page.title}</h1>
            <ButtonLink href={page.liveHref} external>
              {page.liveLabel}
            </ButtonLink>
          </div>

          <div className="about-page-facts work-page-facts">
            {page.meta.map((fact) => (
              <div key={fact.num} className="about-page-fact">
                <p className="about-page-fact-label">
                  <span>{fact.num}</span>
                  <span>{fact.label}</span>
                </p>
                <p className="about-page-fact-value">{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="work-page-lede">
            {page.intro.map((paragraph) => (
              <p key={paragraph}>
                <RichText value={paragraph} />
              </p>
            ))}
          </div>
        </div>

        <div className="padding-global">
          <div className="container-large">
            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.homepage.title}</h2>
                <div className="work-page-copy">
                  {page.homepage.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="beli-shot">
                <BrowserFrame label="larose432.com">
                  <video
                    className="work-page-image"
                    src={page.homepage.video.src}
                    poster={page.homepage.video.poster}
                    width={page.homepage.video.width}
                    height={page.homepage.video.height}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label={page.homepage.video.alt}
                  />
                </BrowserFrame>
                <p className="work-page-shot-note">{page.homepage.note}</p>
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.map.title}</h2>
                <div className="work-page-copy">
                  {page.map.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="beli-shot">
                <BrowserFrame label="larose432.com">
                  <Image
                    src={page.map.image.src}
                    alt={page.map.image.alt}
                    width={page.map.image.width}
                    height={page.map.image.height}
                    className="work-page-image"
                    sizes="(min-width: 768px) 70vw, 100vw"
                  />
                </BrowserFrame>
                <p className="work-page-shot-note">{page.map.note}</p>
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.menu.title}</h2>
                <div className="work-page-copy">
                  {page.menu.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="beli-shot">
                <BrowserFrame label="larose432.com">
                  <Image
                    src={page.menu.image.src}
                    alt={page.menu.image.alt}
                    width={page.menu.image.width}
                    height={page.menu.image.height}
                    className="work-page-image"
                    sizes="(min-width: 768px) 70vw, 100vw"
                  />
                </BrowserFrame>
                <p className="work-page-shot-note">{page.menu.note}</p>
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.result.title}</h2>
                <div className="work-page-copy">
                  {page.result.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                  <p>{page.result.quote}</p>
                  <p>
                    <strong>{page.result.quoteName}</strong>
                    {", "}
                    {page.result.quoteRole}
                  </p>
                </div>
              </div>
            </section>

            <div className="work-page-end">
              <ButtonLink href="/#gallery" flipArrow>
                back to work
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
