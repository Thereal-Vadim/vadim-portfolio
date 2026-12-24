import { koptsevPage } from "@/data/content";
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

function ShotPlaceholder({ note }: { note: string }) {
  return (
    <div className="beli-shot">
      <figure className="fa-browser">
        <div className="fa-browser-bar" aria-hidden="true">
          <span className="fa-browser-dot" />
          <span className="fa-browser-dot" />
          <span className="fa-browser-dot" />
          <span className="fa-browser-url">koptsev</span>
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

export function KoptsevSection() {
  const page = koptsevPage;

  return (
    <article className="koptsev-soon">
      <div className="koptsev-soon-page">
        <section data-scroll="dark" className="work-page-hero theme-dark">
          <div className="work-page-hero-stage">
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
              {(
                [
                  ["homepage", page.homepage],
                  ["slate", page.slate],
                  ["work", page.work],
                ] as const
              ).map(([key, block]) => (
                <section key={key} className="work-page-block">
                  <div className="work-page-split">
                    <h2 className="heading-h5">{block.title}</h2>
                    <div className="work-page-copy">
                      {block.copy.map((paragraph) => (
                        <p key={paragraph}>
                          <RichText value={paragraph} />
                        </p>
                      ))}
                    </div>
                  </div>
                  <ShotPlaceholder note={block.note} />
                </section>
              ))}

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
      </div>
      <p className="koptsev-soon-label">Coming Soon</p>
    </article>
  );
}
