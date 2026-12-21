import { content } from '../../constants/content';

export default function Contact() {
  const { contact } = content;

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
        <form className="contact-form" action="https://formsubmit.co/pragatpatel1908@gmail.com" method="POST">
          <input type="hidden" name="_subject" value="New Contact Message from Portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={typeof window !== 'undefined' ? window.location.origin : ''} />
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
          <button className="primary-action" type="submit">{contact.button}</button>
        </form>
      </div>
    </section>
  );
}
