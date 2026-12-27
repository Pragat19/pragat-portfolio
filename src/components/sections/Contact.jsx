import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, AlertCircle, X, LoaderCircle } from 'lucide-react';
import { content } from '../../constants/content';

export default function Contact() {
  const { contact } = content;
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), toast.type === 'success' ? 5000 : 8000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries());
    setSending(true);
    setToast(null);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/pragatpatel1908@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error('Submission was not confirmed');
      }
      form.reset();
      setToast({ type: 'success', message: 'Message sent successfully. Thank you for reaching out!' });
    } catch {
      setToast({
        type: 'error',
        message: 'Could not confirm your message was sent. Your entries are still here.'
      });
    } finally {
      window.clearTimeout(timeout);
      setSending(false);
    }
  }

  return (
    <section id="contacts" className="portfolio-section">
      <div className="contact-panel" data-reveal>
        <div className="section-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Contact</p>
          <h2>{contact.title}</h2>
          <p>{contact.subtitle}</p>
          <div className="contact-note" aria-hidden="true">
            <span>Let’s build together</span>
            <svg viewBox="0 0 220 14" fill="none" focusable="false">
              <path d="M3 10C57 1 135 1 216 7M65 12c39-5 81-6 120-4" />
            </svg>
          </div>
        </div>
        <form className="contact-form" action="https://formsubmit.co/pragatpatel1908@gmail.com" method="POST"
          onSubmit={handleSubmit} aria-busy={sending}>
          <input type="hidden" name="_subject" value="New Contact Message from Portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={typeof window !== 'undefined' ? window.location.origin : ''} />
          <fieldset className="contact-fields" disabled={sending}>
          <div className="contact-names">
            {contact.formFields.slice(0, 2).map((field) => (
              <label key={field.name}>{field.placeholder}
                <input type={field.type} name={field.name} required />
              </label>
            ))}
          </div>
          <div className="contact-details">
            {contact.formFields.slice(2, 4).map((field) => (
              <label key={field.name}>{field.placeholder}
                <input type={field.type} name={field.name} required={field.type === 'email'} />
              </label>
            ))}
          </div>
          {contact.formFields.slice(4).map((field) => (
            <label key={field.name}>{field.placeholder}
              {field.type === 'textarea'
                ? <textarea name={field.name} rows={5} required />
                : <input type={field.type} name={field.name} required={field.type === 'email'} />}
            </label>
          ))}
          </fieldset>
          <button className="primary-action" type="submit" disabled={sending}>
            {sending ? <><LoaderCircle className="send-spinner" size={18} aria-hidden="true" /> Sending...</> : contact.button}
          </button>
        </form>
      </div>
      {toast && createPortal(
        <div className={`contact-toast contact-toast-${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'}>
          {toast.type === 'success' ? <CheckCircle size={22} aria-hidden="true" /> : <AlertCircle size={22} aria-hidden="true" />}
          <div><strong>{toast.type === 'success' ? 'Message sent' : 'Send unsuccessful'}</strong><p>{toast.message}</p></div>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification"><X size={18} /></button>
        </div>, document.body
      )}
    </section>
  );
}
