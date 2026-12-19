import { useId, type CSSProperties } from 'react';
import {
  contact,
  navLinks,
  socialLinks,
  type NavTarget,
  type SectionId,
} from '../data/content';
import {
  ArrowUpRight,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinterestIcon,
} from './Icons';
import { Logo } from './Logo';
import { Modal } from './Modal';

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  Pinterest: PinterestIcon,
} as const;

interface MenuOverlayProps {
  open: boolean;
  activeSection: SectionId;
  onClose: () => void;
  onNavigate: (target: NavTarget) => void;
  onBook: () => void;
}

export function MenuOverlay({
  open,
  activeSection,
  onClose,
  onNavigate,
  onBook,
}: MenuOverlayProps) {
  const titleId = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="menu-panel"
      overlayClassName="modal--menu"
      closeLabel="Close site menu"
    >
      <div className="menu-panel__bg" aria-hidden="true">
        <img
          src="/images/project-casa-880.webp"
          alt=""
          width={880}
          height={1174}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="menu-panel__inner container">
        <div className="menu-panel__brand">
          <Logo onClick={() => onNavigate('home')} />
        </div>

        <div className="menu-panel__grid">
          <nav className="menu-nav" aria-label="Site menu">
            <h2 id={titleId} className="sr-only">
              Site menu
            </h2>
            <ul className="menu-nav__list">
              {navLinks.map((link, index) => {
                const isActive = link.target !== 'news' && activeSection === link.target;
                return (
                  <li
                    className="menu-nav__item"
                    key={link.label}
                    style={{ '--i': index } as CSSProperties}
                  >
                    <button
                      type="button"
                      className={`menu-nav__link ${isActive ? 'is-active' : ''}`.trim()}
                      data-autofocus={index === 0 ? '' : undefined}
                      onClick={() => onNavigate(link.target)}
                    >
                      <span className="menu-nav__num">0{index + 1}</span>
                      <span className="menu-nav__label">{link.label}</span>
                      {link.target === 'news' && (
                        <span className="menu-nav__tag">Journal</span>
                      )}
                      <ArrowUpRight className="menu-nav__arrow" size={22} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <aside className="menu-aside">
            <div className="menu-aside__block">
              <p className="eyebrow">Visit the Studio</p>
              <address className="menu-aside__address">
                {contact.address[0]}
                <br />
                {contact.address[1]}
              </address>
            </div>

            <div className="menu-aside__block">
              <p className="eyebrow">Enquiries</p>
              <a className="menu-aside__link" href={contact.emailHref}>
                <MailIcon size={17} />
                {contact.email}
              </a>
              <a className="menu-aside__link" href={contact.phoneHref}>
                <PhoneIcon size={17} />
                {contact.phone}
              </a>
            </div>

            <button type="button" className="btn btn--primary menu-aside__btn" onClick={onBook}>
              Book Consultation
              <ArrowUpRight size={17} />
            </button>

            <ul className="menu-aside__socials" aria-label="Social media">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`AAKRITI on ${social.label} (opens in a new tab)`}
                      className="menu-aside__social"
                    >
                      <Icon size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <p className="menu-panel__foot">
          <span>Architecture &amp; Interior Design Studio</span>
          <span>Est. 2000 &mdash; India &amp; Beyond</span>
        </p>
      </div>
    </Modal>
  );
}
