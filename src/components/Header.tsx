import { navLinks, type SectionId } from '../data/content';
import { ArrowUpRight, MenuIcon, SearchIcon } from './Icons';
import { Logo } from './Logo';

interface HeaderProps {
  scrolled: boolean;
  activeSection: SectionId;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenBooking: () => void;
  onOpenNews: () => void;
}

export function Header({
  scrolled,
  activeSection,
  onOpenMenu,
  onOpenSearch,
  onOpenBooking,
  onOpenNews,
}: HeaderProps) {
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner container">
        <Logo />

        <nav className="primary-nav" aria-label="Primary navigation">
          <ul className="primary-nav__list">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.target === 'news' ? (
                  <button type="button" className="primary-nav__link" onClick={onOpenNews}>
                    {link.label}
                  </button>
                ) : (
                  <a
                    href={`#${link.target}`}
                    className={`primary-nav__link ${
                      activeSection === link.target ? 'is-active' : ''
                    }`}
                    aria-current={activeSection === link.target ? 'location' : undefined}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm site-header__cta"
            onClick={onOpenBooking}
          >
            <span className="site-header__cta-long">Consultation</span>
            <span className="site-header__cta-short">Consult</span>
            <ArrowUpRight size={15} />
          </button>
          <button
            type="button"
            className="icon-button site-header__icon"
            aria-label="Search the site"
            onClick={onOpenSearch}
          >
            <SearchIcon size={19} />
          </button>
          <button
            type="button"
            className="icon-button site-header__icon"
            aria-label="Open site menu"
            aria-haspopup="dialog"
            onClick={onOpenMenu}
          >
            <MenuIcon size={21} />
          </button>
        </div>
      </div>
    </header>
  );
}
