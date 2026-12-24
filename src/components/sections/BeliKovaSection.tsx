import Image from "next/image";
import { beliKovaPage } from "@/data/content";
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

function BrowserShot({
  label,
  note,
  src,
  alt,
  width,
  height,
}: {
  label: string;
  note: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="beli-shot">
      <figure className="fa-browser">
        <div className="fa-browser-bar" aria-hidden="true">
          <span className="fa-browser-dot" />
          <span className="fa-browser-dot" />
          <span className="fa-browser-dot" />
          <span className="fa-browser-url">{label}</span>
        </div>
        <div className="fa-browser-screen">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="work-page-image"
            sizes="(min-width: 768px) 70vw, 100vw"
          />
        </div>
      </figure>
      <p className="work-page-shot-note">{note}</p>
    </div>
  );
}

function ShotPlaceholder({ label, note }: { label: string; note: string }) {
  return (
    <div className="beli-shot">
      <figure className="fa-browser">
        <div className="fa-browser-bar" aria-hidden="true">
          <span className="fa-browser-dot" />
          <span className="fa-browser-dot" />
          <span className="fa-browser-dot" />
          <span className="fa-browser-url">{label}</span>
        </div>
        <div className="fa-browser-screen">
          <div className="work-page-placeholder work-page-placeholder--frame">
            <p>Placeholder</p>
          </div>
        </div>
      </figure>
      <p className="work-page-shot-note">{note}</p>
    </div>
  );
}

export function BeliKovaSection() {
  const page = beliKovaPage;

  return (
    <article>
      <section data-scroll="dark" className="work-page-hero theme-dark">
        <div className="work-page-hero-stage">
          <Image
            src={page.hero.photo}
            alt={page.hero.photoAlt}
            fill
            priority
            className="work-page-hero-photo beli-hero-photo"
            sizes="100vw"
          />
          <div className="beli-hero-scrim" aria-hidden="true" />
          <div className="work-page-hero-mark">
            <p className="beli-hero-wordmark">{page.hero.wordmark}</p>
          </div>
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
              <BrowserShot
                label="belikova.site"
                note={page.homepage.note}
                src={page.homepage.image.src}
                alt={page.homepage.image.alt}
                width={page.homepage.image.width}
                height={page.homepage.image.height}
              />
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.preloader.title}</h2>
                <div className="work-page-copy">
                  {page.preloader.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="beli-shot">
                <figure className="fa-browser">
                  <div className="fa-browser-bar" aria-hidden="true">
                    <span className="fa-browser-dot" />
                    <span className="fa-browser-dot" />
                    <span className="fa-browser-dot" />
                    <span className="fa-browser-url">belikova.site</span>
                  </div>
                  <div className="fa-browser-screen">
                    <video
                      className="work-page-image"
                      src={page.preloader.video.src}
                      poster={page.preloader.video.poster}
                      width={page.preloader.video.width}
                      height={page.preloader.video.height}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      aria-label={page.preloader.video.alt}
                    />
                  </div>
                </figure>
                <p className="work-page-shot-note">{page.preloader.note}</p>
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.gallery.title}</h2>
                <div className="work-page-copy">
                  {page.gallery.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="work-page-gallery work-page-gallery--three">
                {page.gallery.shots.map((shot) =>
                  "video" in shot && shot.video ? (
                    <div className="beli-shot" key={shot.note}>
                      <figure className="fa-browser">
                        <div className="fa-browser-bar" aria-hidden="true">
                          <span className="fa-browser-dot" />
                          <span className="fa-browser-dot" />
                          <span className="fa-browser-dot" />
                          <span className="fa-browser-url">{shot.label}</span>
                        </div>
                        <div className="fa-browser-screen">
                          <video
                            className="work-page-image"
                            src={shot.video.src}
                            poster={shot.video.poster}
                            width={shot.video.width}
                            height={shot.video.height}
                            muted
                            loop
                            autoPlay
                            playsInline
                            preload="metadata"
                            aria-label={shot.video.alt}
                          />
                        </div>
                      </figure>
                      <p className="work-page-shot-note">{shot.note}</p>
                    </div>
                  ) : (
                    <ShotPlaceholder key={shot.note} label={shot.label} note={shot.note} />
                  ),
                )}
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
