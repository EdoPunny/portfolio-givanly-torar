import React, { useEffect, useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialSubject = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubject(initialSubject);
    setSubmitted(false);
  }, [initialSubject, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = subject.trim() || 'Studio Project Inquiry';
    const mailBody = `${name.trim() ? `Hi Givanly, I'm ${name.trim()}.\n\n` : 'Hi Givanly,\n\n'}${message.trim()}`;
    const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant shadow-xl overflow-hidden flex flex-col">
        <div className="bg-light-secondary-container/45 px-6 py-5 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-aqua-brush text-light-primary font-headline text-lg">
              G
            </span>
            <div>
              <h3 id="contact-modal-title" className="font-headline text-2xl text-light-primary leading-tight">
                Say Hello
              </h3>
              <p className="font-body text-xs text-light-on-surface-variant">
                Internships, collaborations &amp; illustration inquiries
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-secondary-container transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-light-surface-container-low px-4 py-3 border border-light-outline-variant/60">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="material-symbols-outlined text-light-secondary text-lg shrink-0" aria-hidden="true">
                  mail
                </span>
                <span className="font-body text-sm text-light-primary truncate">
                  {CONTACT_INFO.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1 font-label text-xs text-light-primary hover:bg-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  {copiedEmail ? 'check' : 'content_copy'}
                </span>
                <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-light-surface-container-low px-4 py-3 border border-light-outline-variant/60">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 min-w-0 text-light-primary hover:text-light-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-light-secondary text-lg shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="font-body text-sm tabular-nums truncate">
                  {CONTACT_INFO.phone}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1 font-label text-xs text-light-primary hover:bg-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  {copiedPhone ? 'check' : 'content_copy'}
                </span>
                <span>{copiedPhone ? 'Copied!' : 'Copy Number'}</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSendNote} className="flex flex-col gap-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs text-light-primary">Your Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs text-light-primary">Project Topic</span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brand Identity / Illustration"
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs text-light-primary">Note</span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about your project, timeline, or studio idea..."
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none resize-none"
              />
            </label>

            {submitted && (
              <p className="font-body text-xs text-light-secondary">
                Opening your default mail app to send to {CONTACT_INFO.email}. You can also copy the email address above.
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 font-label text-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-2 font-label text-sm shadow-sm hover:bg-light-primary-container transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  send
                </span>
                <span>Open in Mail</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
