import { useEffect, useState } from 'react';
import type { SectionId } from '../data/content';

const TRACKED_SECTIONS: SectionId[] = [
  'home',
  'philosophy',
  'services',
  'projects',
  'about',
  'testimonials',
  'contact',
];

export function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 36);

      const probe = window.innerHeight * 0.38;
      let current: SectionId = 'home';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) current = 'contact';

      // The philosophy section sits under "Home" in the main navigation.
      setActiveSection(current === 'philosophy' ? 'home' : current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { scrolled, activeSection };
}
