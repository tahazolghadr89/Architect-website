import { services, type ServiceIconName } from '../data/content';
import {
  ArrowUpRight,
  CommercialIcon,
  CompassIcon,
  HomesIcon,
  IndustrialIcon,
  InteriorIcon,
  ResidentialIcon,
} from './Icons';
import { Reveal } from './Reveal';

const serviceIcons: Record<ServiceIconName, typeof ResidentialIcon> = {
  residential: ResidentialIcon,
  interior: InteriorIcon,
  homes: HomesIcon,
  commercial: CommercialIcon,
  industrial: IndustrialIcon,
  planning: CompassIcon,
};

interface ServicesProps {
  onBook: (service?: string) => void;
}

export function Services({ onBook }: ServicesProps) {
  return (
    <section id="services" className="section section--alt services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <Reveal>
              <p className="eyebrow">What We Do</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="services-title" className="section-title">
                Complete design solutions for every space.
              </h2>
            </Reveal>
          </div>

          <Reveal className="section-head__aside" delay={150}>
            <p className="lead">
              From private residences to landmark commercial spaces, our multidisciplinary
              studio brings architecture and interiors together under one roof.
            </p>
            <p className="section-head__meta">
              <span>06</span> Specialised services &middot; End-to-end delivery
            </p>
          </Reveal>
        </div>

        <div className="services__grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.id} className="service-card-wrap" delay={(index % 3) * 80}>
                <article className="service-card gold-sweep">
                  <div className="service-card__top">
                    <span className="service-card__icon">
                      <Icon size={30} />
                    </span>
                    <span className="service-card__index">0{index + 1}</span>
                  </div>

                  <div className="service-card__body">
                    <h3 className="service-card__title">{service.title}</h3>
                    <p className="service-card__text">{service.description}</p>
                  </div>

                  <button
                    type="button"
                    className="service-card__arrow"
                    aria-label={`Enquire about ${service.title}`}
                    onClick={() => onBook(service.title)}
                  >
                    <ArrowUpRight size={20} />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="services__hint" aria-hidden="true">
          Swipe to explore <span>&rarr;</span>
        </p>
      </div>
    </section>
  );
}
