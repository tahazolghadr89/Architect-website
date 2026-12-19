import { socialLinks, type InfoDoc } from '../data/content';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  PinterestIcon,
} from './Icons';
import { Logo } from './Logo';

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  Pinterest: PinterestIcon,
} as const;

const footerLinks = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

interface FooterProps {
  onOpenInfo: (doc: InfoDoc) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p className="footer__tagline">
              Designing spaces. Enriching lives.
              <span>Architecture &amp; interior design since 2000.</span>
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="footer__nav-link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; 2026 AAKRITI Architecture &amp; Interiors Studio. All rights reserved.
          </p>

          <div className="footer__legal">
            <button type="button" className="footer__legal-link" onClick={() => onOpenInfo('privacy')}>
              Privacy Policy
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" className="footer__legal-link" onClick={() => onOpenInfo('terms')}>
              Terms &amp; Conditions
            </button>
          </div>

          <ul className="footer__social" aria-label="Social media">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <li key={social.label}>
                  <a
                    className="footer__social-link"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`AAKRITI on ${social.label} (opens in a new tab)`}
                  >
                    <Icon size={16} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p className="footer__watermark" aria-hidden="true">
        AAKRITI
      </p>
    </footer>
  );
}
