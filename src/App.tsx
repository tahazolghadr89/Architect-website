import { useState } from 'react';
import { About } from './components/About';
import { BookingModal } from './components/BookingModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoModal } from './components/InfoModal';
import { MenuOverlay } from './components/MenuOverlay';
import { Philosophy } from './components/Philosophy';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { SearchDialog } from './components/SearchDialog';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import type { InfoDoc, NavTarget, SectionId } from './data/content';
import { useScrollState } from './hooks/useScrollState';

export default function App() {
  const { scrolled, activeSection } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [booking, setBooking] = useState<{ open: boolean; service?: string }>({ open: false });
  const [projectIndex, setProjectIndex] = useState<number | null>(null);
  const [infoDoc, setInfoDoc] = useState<InfoDoc | null>(null);

  const scrollToSection = (id: SectionId) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const url =
      id === 'home'
        ? `${window.location.pathname}${window.location.search}`
        : `#${id}`;
    window.history.replaceState(null, '', url);

    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  };

  const handleNavigate = (target: NavTarget) => {
    setMenuOpen(false);
    setSearchOpen(false);
    if (target === 'news') {
      setInfoDoc('news');
      return;
    }
    scrollToSection(target);
  };

  const openBooking = (service?: string) => {
    setMenuOpen(false);
    setSearchOpen(false);
    setInfoDoc(null);
    setBooking({ open: true, service });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header
        scrolled={scrolled}
        activeSection={activeSection}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBooking={() => openBooking()}
        onOpenNews={() => handleNavigate('news')}
      />

      <main id="main-content">
        <Hero />
        <Philosophy />
        <Services onBook={openBooking} />
        <Projects onOpenProject={setProjectIndex} />
        <About />
        <Testimonials />
        <Contact onBook={() => openBooking()} />
      </main>

      <Footer onOpenInfo={setInfoDoc} />

      <MenuOverlay
        open={menuOpen}
        activeSection={activeSection}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        onBook={() => openBooking()}
      />
      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />
      <BookingModal
        open={booking.open}
        service={booking.service}
        onClose={() => setBooking({ open: false })}
      />
      <ProjectModal
        index={projectIndex}
        onChange={setProjectIndex}
        onClose={() => setProjectIndex(null)}
      />
      <InfoModal doc={infoDoc} onClose={() => setInfoDoc(null)} />
    </>
  );
}
