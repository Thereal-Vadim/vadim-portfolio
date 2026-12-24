import Image from "next/image";
import { amberPage } from "@/data/content";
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

export function AmberSection() {
  const page = amberPage;

  return (
    <article>
      <section data-scroll="dark" className="work-page-hero theme-dark">
        <div className="work-page-hero-stage">
          <Image
            src={page.hero.photo}
            alt={page.hero.photoAlt}
            fill
            priority
            className="work-page-hero-photo gg-hero-photo"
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
              <div className="work-page-split work-page-split--mobile">
                <div>
                  <h2 className="heading-h5">{page.crossPlatform.title}</h2>
                  <div className="work-page-copy">
                    {page.crossPlatform.copy.map((paragraph) => (
                      <p key={paragraph}>
                        <RichText value={paragraph} />
                      </p>
                    ))}
                  </div>
                </div>
                <figure className="work-page-phone gg-phone amber-phone">
                  <Image
                    src={page.crossPlatform.phone.src}
                    alt={page.crossPlatform.phone.alt}
                    width={page.crossPlatform.phone.width}
                    height={page.crossPlatform.phone.height}
                    className="work-page-image"
                    sizes="(min-width: 768px) 18rem, 62vw"
                  />
                </figure>
              </div>
              <div className="gg-devices">
                <div className="gg-devices-pair">
                  {page.crossPlatform.shots.map((shot) => (
                    <figure key={shot.src} className="work-page-frame">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        className="work-page-image"
                        sizes="(min-width: 768px) 36rem, 100vw"
                      />
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.mobileGallery.title}</h2>
                <div className="work-page-copy">
                  {page.mobileGallery.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="gg-devices">
                {page.mobileGallery.rows.map((row) => (
                  <figure key={row.src} className="work-page-frame">
                    <Image
                      src={row.src}
                      alt={row.alt}
                      width={row.width}
                      height={row.height}
                      className="work-page-image"
                      sizes="(min-width: 768px) 72rem, 100vw"
                    />
                    <figcaption className="work-page-shot-note">{row.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.language.title}</h2>
                <div className="work-page-copy">
                  {page.language.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <figure className="work-page-frame gg-monitor-frame">
                <Image
                  src={page.language.monitor.src}
                  alt={page.language.monitor.alt}
                  width={page.language.monitor.width}
                  height={page.language.monitor.height}
                  className="work-page-image"
                  sizes="(min-width: 768px) 72rem, 100vw"
                />
              </figure>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.workflows.title}</h2>
                <div className="work-page-copy">
                  {page.workflows.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="gg-motion">
                {page.workflows.items.map((item) => (
                  <figure key={item.src} className="work-page-frame">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="work-page-image"
                      sizes="(min-width: 900px) 24rem, 100vw"
                    />
                    <figcaption className="work-page-shot-note">{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.themes.title}</h2>
                <div className="work-page-copy">
                  {page.themes.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="gg-themes">
                {page.themes.themes.map((theme) => (
                  <figure key={theme.src} className="work-page-frame">
                    <Image
                      src={theme.src}
                      alt={theme.alt}
                      width={theme.width}
                      height={theme.height}
                      className="work-page-image"
                      sizes="(min-width: 900px) 18rem, 50vw"
                    />
                    <figcaption className="work-page-shot-note">{theme.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.close.title}</h2>
                <div className="work-page-copy">
                  {page.close.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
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
