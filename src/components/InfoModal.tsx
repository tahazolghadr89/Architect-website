import { useId } from 'react';
import type { InfoDoc } from '../data/content';
import { Modal } from './Modal';

interface InfoModalProps {
  doc: InfoDoc | null;
  onClose: () => void;
}

interface ContentSection {
  heading: string;
  body: string;
}

const newsItems = [
  {
    category: 'Awards',
    date: 'June 2026',
    title: 'Casa Solstice named Residential Project of the Year',
    excerpt:
      'Our glass pavilion in Alibaug was recognised at the Design & Architecture Awards for its restraint, materiality and seamless connection to the landscape.',
  },
  {
    category: 'New Work',
    date: 'March 2026',
    title: 'The Courtyard House opens its doors in New Delhi',
    excerpt:
      'A quiet home arranged around a single olive tree. The project explores how light, concrete and shade can create calm in the heart of the city.',
  },
  {
    category: 'Studio',
    date: 'November 2025',
    title: 'AAKRITI expands its studio to Bengaluru',
    excerpt:
      'Our new South India studio brings architecture, interiors and landscape teams closer to a growing family of clients across the region.',
  },
];

const privacySections: ContentSection[] = [
  {
    heading: 'Information we collect',
    body: 'We collect only the details you choose to share with us, such as your name, email address, phone number and a description of your project when you request a consultation or contact the studio.',
  },
  {
    heading: 'How we use your information',
    body: 'Your details are used to respond to your enquiry, arrange consultations and improve our services. We do not sell, rent or trade personal information to third parties.',
  },
  {
    heading: 'Cookies and local storage',
    body: 'This website does not use advertising trackers. Essential storage may be used to remember basic interface preferences and keep the site working correctly.',
  },
  {
    heading: 'Your choices',
    body: 'You may ask us to access, correct or delete the personal information you have shared with us at any time by writing to hello@aakriti.studio. We will respond within a reasonable period.',
  },
  {
    heading: 'Contact',
    body: 'For privacy questions, contact AAKRITI Architecture & Interiors Studio, Studio 402, Golf Course Road, Gurugram, Haryana 122002, India, or email hello@aakriti.studio.',
  },
];

const termsSections: ContentSection[] = [
  {
    heading: 'Use of this website',
    body: 'This website is provided for general information about AAKRITI Architecture & Interiors Studio and its work. By using it, you agree to use it lawfully and not to interfere with its operation or security.',
  },
  {
    heading: 'Intellectual property',
    body: 'All text, images, plans and design marks on this website belong to AAKRITI or are used with permission. No content may be copied, reproduced or distributed without prior written consent.',
  },
  {
    heading: 'Project information',
    body: 'Project descriptions and imagery are illustrative of our work and may be simplified. Nothing on this website is a binding offer, and the scope, timeline and fees for any project are confirmed only in a written agreement.',
  },
  {
    heading: 'Consultation requests',
    body: 'Submitting a consultation request does not create a client relationship. A relationship begins only when both parties sign a written engagement letter.',
  },
  {
    heading: 'External links',
    body: 'Where this website links to third-party sites, we do not control and are not responsible for their content, policies or availability.',
  },
  {
    heading: 'Governing law',
    body: 'These terms are governed by the laws of India, and the courts at Gurugram, Haryana have exclusive jurisdiction over any dispute that may arise.',
  },
];

export function InfoModal({ doc, onClose }: InfoModalProps) {
  const titleId = useId();
  const open = doc !== null;
  const title =
    doc === 'news' ? 'Studio news & notes.' : doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
  const eyebrow = doc === 'news' ? 'Studio News' : 'Legal';

  const sections = doc === 'privacy' ? privacySections : doc === 'terms' ? termsSections : [];

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="info-panel"
      overlayClassName="modal--info"
      closeLabel={doc === 'news' ? 'Close studio news' : `Close ${title.toLowerCase()}`}
    >
      <div className="info-modal">
        <header className="modal-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={titleId} className="modal-title">
            {title}
          </h2>
        </header>

        {doc === 'news' && (
          <>
            <p className="modal-subtitle">
              Fresh from the studio &mdash; awards, openings and ideas we are exploring.
            </p>
            <div className="news-list">
              {newsItems.map((item) => (
                <article className="news-item" key={item.title}>
                  <p className="news-item__meta">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </p>
                  <h3 className="news-item__title">{item.title}</h3>
                  <p className="news-item__text">{item.excerpt}</p>
                </article>
              ))}
            </div>
            <p className="info-modal__note">
              For press and speaking enquiries, write to{' '}
              <a href="mailto:press@aakriti.studio">press@aakriti.studio</a>.
            </p>
          </>
        )}

        {(doc === 'privacy' || doc === 'terms') && (
          <>
            <p className="modal-subtitle">
              {doc === 'privacy'
                ? 'Your trust matters to us. This policy explains how we handle the information you share with AAKRITI.'
                : 'These terms set out the basis on which you may use this website and the information it contains.'}
            </p>
            <div className="legal-copy">
              {sections.map((section, i) => (
                <section className="legal-copy__section" key={section.heading}>
                  <h3 className="legal-copy__heading">
                    <span>0{i + 1}</span>
                    {section.heading}
                  </h3>
                  <p>{section.body}</p>
                </section>
              ))}
            </div>
            <p className="info-modal__note">
              Last updated: December 2026. Questions? Write to{' '}
              <a href="mailto:hello@aakriti.studio">hello@aakriti.studio</a>.
            </p>
          </>
        )}
      </div>
    </Modal>
  );
}
