import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { contact, services } from '../data/content';
import { ArrowUpRight, CheckIcon, MailIcon } from './Icons';
import { Modal } from './Modal';

interface BookingModalProps {
  open: boolean;
  service?: string;
  onClose: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const defaultService = 'Not sure yet';

function createInitialValues(service?: string): FormValues {
  return {
    name: '',
    email: '',
    phone: '',
    service: service ?? defaultService,
    location: '',
    message: '',
  };
}

function buildMailto(values: FormValues): string {
  const subject = `Consultation request - ${values.service}`;
  const lines = [
    'Hello AAKRITI team,',
    '',
    'I would like to book a consultation.',
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
    `Service of interest: ${values.service}`,
    values.location.trim() ? `Project location: ${values.location.trim()}` : null,
    values.message.trim() ? `About my project:\n${values.message.trim()}` : null,
    '',
    'Thank you.',
  ].filter((line): line is string => line !== null);

  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join('\n'),
  )}`;
}

export function BookingModal({ open, service, onClose }: BookingModalProps) {
  const rawId = useId();
  const prefix = rawId.replace(/:/g, '');
  const titleId = `${prefix}-title`;
  const serviceOptions = [
    defaultService,
    ...services.map((item) => item.title),
    'Other / Design advisory',
  ];

  const [values, setValues] = useState<FormValues>(() => createInitialValues(service));
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [lastMailto, setLastMailto] = useState('');
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setValues(createInitialValues(service));
      setErrors({});
      setPrepared(false);
      setLastMailto('');
    }
  }, [open, service]);

  useEffect(() => {
    if (!prepared) return;
    const timer = window.setTimeout(() => successRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [prepared]);

  const updateField =
    (field: keyof FormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !/^[+\d][\d\s\-()]{6,}$/.test(values.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!values.service) nextErrors.service = 'Please choose a service.';

    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const field = document.getElementById(`${prefix}-${firstError}`);
      field?.focus();
      return;
    }

    const mailto = buildMailto(values);
    setLastMailto(mailto);
    setPrepared(true);

    try {
      window.location.href = mailto;
    } catch {
      // The success view offers a second email link if no mail app is available.
    }
  };

  const fieldClass = (field: keyof FormValues) =>
    `field ${errors[field] ? 'has-error' : ''}`.trim();

  const firstName = values.name.trim().split(/\s+/)[0] || 'there';

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="booking-panel"
      overlayClassName="modal--booking"
      closeLabel="Close consultation form"
    >
      <div className="booking-modal">
        {prepared ? (
          <div className="booking-success" ref={successRef} tabIndex={-1}>
            <span className="booking-success__icon" aria-hidden="true">
              <CheckIcon size={30} />
            </span>
            <p className="eyebrow">Request Prepared</p>
            <h2 id={titleId} className="modal-title">
              Thank you, {firstName}.
            </h2>
            <p className="modal-subtitle">
              Your email app should now open with your consultation request ready to send. Press
              send there to complete it. If nothing opened, write to{' '}
              <a href={contact.emailHref}>{contact.email}</a> or call{' '}
              <a href={contact.phoneHref}>{contact.phone}</a>.
            </p>
            <div className="booking-success__actions">
              <a className="btn btn--primary" href={lastMailto}>
                Open Email Again
                <MailIcon size={17} />
              </a>
              <button type="button" className="btn btn--outline" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <header className="modal-head">
              <p className="eyebrow">Consultation</p>
              <h2 id={titleId} className="modal-title">
                Begin a conversation.
              </h2>
              <p className="modal-subtitle">
                Share a few details and our studio team will help you take the first step. The
                first 30-minute consultation is complimentary.
              </p>
            </header>

            <form className="booking-form" noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className={fieldClass('name')}>
                  <label htmlFor={`${prefix}-name`}>
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${prefix}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ananya Sharma"
                    value={values.name}
                    onChange={updateField('name')}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? `${prefix}-name-error` : undefined}
                    data-autofocus
                  />
                  {errors.name && (
                    <p className="field__error" id={`${prefix}-name-error`} role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={fieldClass('email')}>
                  <label htmlFor={`${prefix}-email`}>
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${prefix}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={updateField('email')}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? `${prefix}-email-error` : undefined}
                  />
                  {errors.email && (
                    <p className="field__error" id={`${prefix}-email-error`} role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className={fieldClass('phone')}>
                  <label htmlFor={`${prefix}-phone`}>
                    Phone <span className="field__optional">(optional)</span>
                  </label>
                  <input
                    id={`${prefix}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={updateField('phone')}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? `${prefix}-phone-error` : undefined}
                  />
                  {errors.phone && (
                    <p className="field__error" id={`${prefix}-phone-error`} role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className={fieldClass('service')}>
                  <label htmlFor={`${prefix}-service`}>
                    Service of interest <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id={`${prefix}-service`}
                    name="service"
                    value={values.service}
                    onChange={updateField('service')}
                    aria-invalid={errors.service ? true : undefined}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`${fieldClass('location')} field--full`}>
                  <label htmlFor={`${prefix}-location`}>
                    Project location <span className="field__optional">(optional)</span>
                  </label>
                  <input
                    id={`${prefix}-location`}
                    name="location"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="City or neighbourhood"
                    value={values.location}
                    onChange={updateField('location')}
                  />
                </div>

                <div className={`${fieldClass('message')} field--full`}>
                  <label htmlFor={`${prefix}-message`}>
                    Tell us about your space <span className="field__optional">(optional)</span>
                  </label>
                  <textarea
                    id={`${prefix}-message`}
                    name="message"
                    rows={3}
                    placeholder="Plot size, type of project, timeline or anything else you would like us to know."
                    value={values.message}
                    onChange={updateField('message')}
                  />
                </div>
              </div>

              <div className="booking-form__footer">
                <p className="booking-form__note">
                  Your details stay private and are used only to respond to this request. We reply
                  within one business day.
                </p>
                <button type="submit" className="btn btn--primary">
                  Request Consultation
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </Modal>
  );
}
