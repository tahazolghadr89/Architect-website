import { useRef, useState, type TouchEvent } from 'react';
import { testimonials } from '../data/content';
import { ArrowLeft, ArrowRight, QuoteIcon, StarIcon } from './Icons';
import { Reveal } from './Reveal';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = testimonials.length;
  const current = testimonials[index];

  const goTo = (next: number) => {
    setIndex(((next % total) + total) % total);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 48) goTo(index + (delta < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <section
      id="testimonials"
      className="section testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials__glow" aria-hidden="true" />

      <div className="container testimonials__grid">
        <div className="testimonials__intro">
          <Reveal>
            <p className="eyebrow">Client Testimonials</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="testimonials-title" className="section-title">
              Trusted by homeowners and businesses alike.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="lead">
              Our favourite measure of success is how our clients feel in the spaces we create
              together. Here is what a few of them have to say.
            </p>
          </Reveal>

          <Reveal className="testimonials__proof" delay={220}>
            <div className="testimonials__avatars" aria-hidden="true">
              {testimonials.map((item) => (
                <img
                  key={item.id}
                  src={item.avatar}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
            <div>
              <div className="testimonials__proof-stars" role="img" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} size={13} />
                ))}
                <span>4.9 / 5</span>
              </div>
              <p>Average rating from 120+ delighted clients</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="testimonials__stage" delay={140}>
          <div
            className="testimonial-card"
            role="group"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="testimonial-card__top">
              <QuoteIcon size={58} className="testimonial-card__quote" />
              <div className="testimonial-card__stars" role="img" aria-label="Rated 5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} size={17} />
                ))}
              </div>
            </div>

            <div className="testimonial-card__slide" aria-live="polite" aria-atomic="true">
              <blockquote className="testimonial-card__quote-text" key={current.id}>
                <p>&ldquo;{current.quote}&rdquo;</p>
              </blockquote>
            </div>

            <div className="testimonial-card__person" key={`person-${current.id}`}>
              <img
                className="testimonial-card__avatar"
                src={current.avatar}
                alt={`Portrait of ${current.name}`}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="testimonial-card__name">{current.name}</p>
                <p className="testimonial-card__role">{current.role}</p>
              </div>
            </div>
          </div>

          <div className="testimonials__nav">
            <div className="testimonials__buttons">
              <button
                type="button"
                className="circle-btn"
                aria-label="Previous testimonial"
                onClick={() => goTo(index - 1)}
              >
                <ArrowLeft size={19} />
              </button>
              <button
                type="button"
                className="circle-btn"
                aria-label="Next testimonial"
                onClick={() => goTo(index + 1)}
              >
                <ArrowRight size={19} />
              </button>
            </div>

            <div className="testimonials__progress" aria-hidden="true">
              <span className="testimonials__count">
                <strong>0{index + 1}</strong> / 0{total}
              </span>
              <span className="testimonials__track">
                <span style={{ width: `${((index + 1) / total) * 100}%` }} />
              </span>
            </div>

            <div className="testimonials__dots" role="group" aria-label="Choose testimonial">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`testimonials__dot ${i === index ? 'is-active' : ''}`.trim()}
                  aria-label={`Show testimonial ${i + 1}: ${item.name}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
