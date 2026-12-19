import { contact } from '../data/content';
import { ArrowUpRight, MailIcon, MapPinIcon, PhoneIcon } from './Icons';
import { Reveal } from './Reveal';

interface ContactProps {
  onBook: () => void;
}

export function Contact({ onBook }: ContactProps) {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel">
          <div className="contact__copy">
            <Reveal>
              <p className="eyebrow">Start a Conversation</p>
            </Reveal>

            <Reveal delay={80}>
              <h2 id="contact-title" className="section-title contact__title">
                Let&rsquo;s create something <em className="accent-italic">extraordinary</em>{' '}
                together.
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <p className="lead">
                Tell us about your plot, your property or simply the way you want to live. Book a
                complimentary 30-minute consultation and let&rsquo;s explore what is possible
                &mdash; in the studio, on site or by video.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <ul className="contact__list">
                <li className="contact__item">
                  <span className="contact__icon" aria-hidden="true">
                    <PhoneIcon size={19} />
                  </span>
                  <div>
                    <p className="contact__label">Call the studio</p>
                    <a className="contact__value" href={contact.phoneHref}>
                      {contact.phone}
                    </a>
                  </div>
                </li>

                <li className="contact__item">
                  <span className="contact__icon" aria-hidden="true">
                    <MailIcon size={19} />
                  </span>
                  <div>
                    <p className="contact__label">Write to us</p>
                    <a className="contact__value" href={contact.emailHref}>
                      {contact.email}
                    </a>
                  </div>
                </li>

                <li className="contact__item">
                  <span className="contact__icon" aria-hidden="true">
                    <MapPinIcon size={19} />
                  </span>
                  <div>
                    <p className="contact__label">Visit the studio</p>
                    <address className="contact__value contact__value--address">
                      {contact.address[0]}
                      <br />
                      {contact.address[1]}
                    </address>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal className="contact__visual" delay={160}>
            <img
              src="/images/contact-880.webp"
              srcSet="/images/contact-560.webp 560w, /images/contact-880.webp 880w"
              sizes="(max-width: 980px) 92vw, 44vw"
              alt="A cognac leather lounge chair beside a warm brass lamp in a walnut-panelled interior at evening."
              width={880}
              height={1184}
              loading="lazy"
              decoding="async"
            />
            <div className="contact__visual-shade" aria-hidden="true" />

            <div className="contact__cta">
              <div className="contact__cta-copy">
                <p className="contact__cta-label">Complimentary 30-minute consultation</p>
                <p className="contact__cta-title">Your space, thoughtfully considered.</p>
              </div>
              <button type="button" className="btn btn--primary" onClick={onBook}>
                Book Consultation
                <ArrowUpRight size={17} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
