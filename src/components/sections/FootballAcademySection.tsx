"use client";

import Image from "next/image";
import { footballAcademyPage } from "@/data/content";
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
  playOnHover = false,
}: {
  children: React.ReactNode;
  label: string;
  playOnHover?: boolean;
}) {
  const setPlaying = (frame: HTMLElement, playing: boolean) => {
    frame.querySelectorAll("video").forEach((video) => {
      if (playing) {
        void video.play();
      } else {
        video.pause();
      }
    });
  };

  return (
    <figure
      className="fa-browser"
      onMouseEnter={
        playOnHover ? (event) => setPlaying(event.currentTarget, true) : undefined
      }
      onMouseLeave={
        playOnHover ? (event) => setPlaying(event.currentTarget, false) : undefined
      }
    >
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

export function FootballAcademySection() {
  const page = footballAcademyPage;

  return (
    <article>
      <section data-scroll="dark" className="work-page-hero theme-dark">
        <div className="work-page-hero-stage">
          <Image
            src={page.hero.photo}
            alt={page.hero.photoAlt}
            fill
            priority
            className="work-page-hero-photo fa-hero-photo"
            sizes="100vw"
          />
          <div className="work-page-hero-scrim" aria-hidden="true" />
          <div className="work-page-hero-mark fa-hero-mark">
            <Image
              src={page.hero.lockup}
              alt="MSM Football Academy Prague"
              width={697}
              height={812}
              priority
              className="work-page-hero-lockup"
            />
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
                <h2 className="heading-h5">{page.brand.title}</h2>
                <div className="work-page-copy">
                  {page.brand.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <div className="work-page-gallery work-page-gallery--three fa-brand-gallery">
                {page.brand.images.map((image) => (
                  <figure
                    key={image.src}
                    className={`work-page-frame${image.src.includes("kit-summer-camp") ? " fa-brand-poster" : ""}${image.src.includes("lockup-color") || image.src.includes("lockup-white") ? " work-page-frame--contain" : ""}${image.src.includes("lockup-color") ? " fa-brand-shield" : ""}${image.src.includes("lockup-white") ? " fa-brand-asphalt" : ""}`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="work-page-image"
                      sizes="(min-width: 768px) 33vw, 90vw"
                    />
                  </figure>
                ))}
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.website.title}</h2>
                <div className="work-page-copy">
                  {page.website.copy.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText value={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              <BrowserFrame label="fcmsm.eu" playOnHover>
                <video
                  className="work-page-image"
                  src={page.website.screens[0].src}
                  width={page.website.screens[0].width}
                  height={page.website.screens[0].height}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/images/projects/football-academy/desktop-home.jpg"
                  aria-label={page.website.screens[0].alt}
                />
              </BrowserFrame>
              <div className="fa-desktop-row fa-desktop-row--fit">
                {page.website.screens.slice(1).map((screen) => (
                  <BrowserFrame key={screen.src} label="fcmsm.eu" playOnHover>
                    {screen.src.endsWith(".mp4") ? (
                      <video
                        className="work-page-image"
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={
                          screen.src.includes("half-year")
                            ? "/images/projects/football-academy/desktop-half-year.jpg"
                            : "/images/projects/football-academy/desktop-one-year.jpg"
                        }
                        aria-label={screen.alt}
                      />
                    ) : (
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={screen.width}
                        height={screen.height}
                        className="work-page-image"
                        sizes="(min-width: 768px) 35vw, 90vw"
                      />
                    )}
                  </BrowserFrame>
                ))}
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-print-grid">
                <div className="work-page-print-copy">
                  <h2 className="heading-h5">{page.print.title}</h2>
                  <div className="work-page-copy">
                    {page.print.copy.map((paragraph) => (
                      <p key={paragraph}>
                        <RichText value={paragraph} />
                      </p>
                    ))}
                  </div>
                </div>
                {page.print.images.map((image) => (
                  <figure key={image.src} className="work-page-frame">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="work-page-image"
                      sizes="(min-width: 768px) 33vw, 90vw"
                    />
                  </figure>
                ))}
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split fa-ig-split">
                <div>
                  <h2 className="heading-h5">{page.instagram.title}</h2>
                  <div className="work-page-copy">
                    {page.instagram.copy.map((paragraph) => (
                      <p key={paragraph}>
                        <RichText value={paragraph} />
                      </p>
                    ))}
                  </div>
                  <div className="fa-ig-link">
                    <ButtonLink href={page.instagram.href} external>
                      {page.instagram.handle}
                    </ButtonLink>
                  </div>
                </div>
                <figure className="work-page-frame fa-ig-frame fa-ig-frame--compact">
                  <Image
                    src={page.instagram.image.src}
                    alt={page.instagram.image.alt}
                    width={page.instagram.image.width}
                    height={page.instagram.image.height}
                    className="work-page-image"
                    sizes="(min-width: 768px) 20vw, 70vw"
                  />
                </figure>
              </div>
            </section>

            <section className="work-page-block">
              <div className="work-page-split">
                <h2 className="heading-h5">{page.process.title}</h2>
                <div className="work-page-copy">
                  <p>
                    <RichText value={page.process.body} />
                  </p>
                </div>
              </div>
            </section>

            <section className="work-page-block work-page-recommend">
              <figure className="work-page-portrait">
                <Image
                  src={page.recommendation.photo}
                  alt={page.recommendation.name}
                  width={800}
                  height={800}
                  className="work-page-portrait-image"
                />
              </figure>
              <div>
                <p className="work-page-recommend-name">
                  <span>{page.recommendation.name}</span>
                  <span>{page.recommendation.role}</span>
                </p>
                <div className="work-page-copy">
                  {page.recommendation.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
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
