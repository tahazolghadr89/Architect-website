import { useState } from 'react';
import { CheckIcon, ChevronDown, SparkleIcon } from './Icons';
import { Reveal } from './Reveal';

const points = ['Innovative design approach', 'Premium quality', 'A lasting impact'];

export function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="section section--about about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <Reveal>
            <p className="eyebrow">About AAKRITI</p>
          </Reveal>

          <Reveal delay={80}>
            <h2 id="about-title" className="section-title">
              Modern living.
              <br />
              <em className="accent-italic">Timeless elegance.</em>
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <p className="lead">
              At AAKRITI, we see architecture as more than structure and interiors as more than
              decoration. Since 2000, our studio has brought together architects, designers and
              craftspeople to create homes and workplaces that feel effortless, elegant and
              deeply personal.
            </p>
          </Reveal>

          <div id="about-more" className="about__more" hidden={!expanded}>
            <p>
              Our approach is collaborative and hands-on. From the first concept sketch to the
              final styling, a dedicated team stays close to every decision, protecting the
              integrity of the design and the quality of the finish.
            </p>
            <p>
              We source materials responsibly, partner with skilled artisans and design for
              longevity &mdash; so that each space grows more beautiful with time. Today our work
              spans private residences, hospitality, retail and workplaces across India and
              beyond, united by one belief: thoughtful design changes how people live.
            </p>
          </div>

          <Reveal delay={200}>
            <ul className="about__points">
              {points.map((point) => (
                <li className="about__point" key={point}>
                  <span className="about__check" aria-hidden="true">
                    <CheckIcon size={14} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <button
              type="button"
              className="btn btn--outline gold-sweep"
              aria-expanded={expanded}
              aria-controls="about-more"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? 'Show Less' : 'View More'}
              <ChevronDown
                size={17}
                className={`btn__chevron ${expanded ? 'is-open' : ''}`.trim()}
              />
            </button>
          </Reveal>
        </div>

        <Reveal className="about__visual" delay={140}>
          <div className="about__frame">
            <img
              src="/images/about-1248.webp"
              srcSet="/images/about-800.webp 800w, /images/about-1248.webp 1248w"
              sizes="(max-width: 900px) 92vw, 56vw"
              alt="Panoramic view of a contemporary travertine and glass villa reflected in an infinity pool at dusk."
              width={1248}
              height={832}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__note">
            <SparkleIcon size={14} />
            <span>25+ Years of Design Excellence</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
