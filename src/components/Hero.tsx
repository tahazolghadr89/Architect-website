import type { CSSProperties } from 'react';
import { stats, type Stat } from '../data/content';
import {
  ArrowDown,
  ArrowUpRight,
  AwardIcon,
  CompassIcon,
  ProjectsStatIcon,
  SparkleIcon,
} from './Icons';

const statIcons = {
  award: AwardIcon,
  projects: ProjectsStatIcon,
  compass: CompassIcon,
} as const;

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const Icon = statIcons[stat.icon];

  return (
    <div className="hero__card-slot">
      <article
        className="stat-card gold-sweep hero-rise"
        style={{ '--d': `${1.02 + index * 0.12}s` } as CSSProperties}
      >
        <div className="stat-card__top">
          <span className="stat-card__index">{stat.index}</span>
          <span className="stat-card__icon">
            <Icon size={20} />
          </span>
        </div>

        {stat.value ? (
          <>
            <p className="stat-card__value">
              {stat.value}
              <span>{stat.suffix}</span>
            </p>
            <p className="stat-card__label">{stat.label}</p>
          </>
        ) : (
          <>
            <p className="stat-card__label">{stat.label}</p>
            <p className="stat-card__purpose">{stat.purpose}</p>
          </>
        )}
      </article>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <img
          src="/images/hero-1400.webp"
          srcSet="/images/hero-900.webp 900w, /images/hero-1400.webp 1400w"
          sizes="100vw"
          alt=""
          width={1392}
          height={752}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__inner container">
        <div className="hero__topline hero-rise" style={{ '--d': '0.1s' } as CSSProperties}>
          <span>Est. 2000 &mdash; India &amp; Beyond</span>
          <span className="hero__topline-line" aria-hidden="true" />
          <span>Architecture &amp; Interior Design Studio</span>
        </div>

        <h1 id="hero-title" className="hero__title" aria-label="AAKRITI">
          {'AAKRITI'.split('').map((letter, index) => (
            <span className="hero__letter-mask" aria-hidden="true" key={`${letter}-${index}`}>
              <span
                className="hero__letter"
                style={{ '--i': index } as CSSProperties}
              >
                {letter}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero__subtitle hero-rise" style={{ '--d': '0.72s' } as CSSProperties}>
          <span className="hero__subtitle-line" aria-hidden="true" />
          <SparkleIcon size={10} />
          Interiors / Architecture
          <SparkleIcon size={10} />
          <span className="hero__subtitle-line" aria-hidden="true" />
        </p>

        <div className="hero__bottom">
          <div className="hero__lead">
            <p
              className="hero__since hero-rise"
              style={{ '--d': '0.86s' } as CSSProperties}
            >
              <span className="hero__since-dot" aria-hidden="true" />
              Since 2000
            </p>

            <p
              className="hero__tagline hero-rise"
              style={{ '--d': '0.96s' } as CSSProperties}
            >
              Designing spaces.
              <br />
              <em>Enriching lives.</em>
            </p>

            <p
              className="hero__desc hero-rise"
              style={{ '--d': '1.08s' } as CSSProperties}
            >
              We shape refined, enduring environments for living, working and gathering &mdash;
              where every line has purpose and every detail feels considered.
            </p>

            <div
              className="hero__actions hero-rise"
              style={{ '--d': '1.2s' } as CSSProperties}
            >
              <a href="#projects" className="btn btn--primary">
                View Projects
                <ArrowUpRight size={17} />
              </a>
              <a href="#philosophy" className="hero__scroll-link">
                <span className="hero__scroll-icon" aria-hidden="true">
                  <ArrowDown size={16} />
                </span>
                Scroll to explore
              </a>
            </div>
          </div>

          <div className="hero__cards" aria-label="Studio at a glance">
            {stats.map((stat, index) => (
              <StatCard key={stat.index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
