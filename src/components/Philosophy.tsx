import { features } from '../data/content';
import { ArrowUpRight, BetterLivingIcon, ClientFirstIcon, TimelessIcon } from './Icons';
import { Reveal } from './Reveal';

const featureIcons = {
  client: ClientFirstIcon,
  timeless: TimelessIcon,
  living: BetterLivingIcon,
} as const;

export function Philosophy() {
  return (
    <section id="philosophy" className="section philosophy" aria-labelledby="philosophy-title">
      <div className="container philosophy__grid">
        <div className="philosophy__copy">
          <Reveal>
            <p className="eyebrow">Our Philosophy</p>
          </Reveal>

          <Reveal delay={80}>
            <h2 id="philosophy-title" className="section-title">
              Inspired by purpose.
              <br />
              <em className="accent-italic">Driven by detail.</em>
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="lead">
              We believe great spaces begin with listening &mdash; to the site, to the light and to
              the people who will call them home. Every AAKRITI project is a careful balance of
              art and function, crafted to feel effortless today and enduring for generations.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="philosophy__features">
              {features.map((feature) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <div className="feature" key={feature.title}>
                    <span className="feature__icon">
                      <Icon size={26} />
                    </span>
                    <h3 className="feature__title">{feature.title}</h3>
                    <p className="feature__text">{feature.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={280}>
            <a href="#about" className="btn btn--outline gold-sweep">
              Our Studio
              <ArrowUpRight size={17} />
            </a>
          </Reveal>
        </div>

        <Reveal className="philosophy__visual" delay={120}>
          <div className="philosophy__frame">
            <img
              src="/images/philosophy-880.webp"
              srcSet="/images/philosophy-560.webp 560w, /images/philosophy-880.webp 880w"
              sizes="(max-width: 900px) 92vw, 45vw"
              alt="A sculptural cream sofa, walnut wall panelling and warm evening light in a luxury living room."
              width={880}
              height={1184}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="philosophy__badge">
            <p className="philosophy__badge-number">2000</p>
            <p className="philosophy__badge-label">Projects Across the World.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
