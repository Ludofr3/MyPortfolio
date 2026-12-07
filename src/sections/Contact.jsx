import { useState } from "react";
import emailjs from '@emailjs/browser';
import { baseUrl } from '../config';
import PropTypes from 'prop-types';

const Contact = ({ isSmall, isMobile, isTablet }) => {
  const [loading, setLoading] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' });
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = ({ target: { name, value } }) => {
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setFormStatus({ type: 'idle', message: '' });
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFormStatus({ type: 'idle', message: '' });

    try {
      await emailjs.send('service_yupm87o', 'template_1k8zelu', {
        from_name: form.name,
        to_name: 'Ludovic',
        from_email: form.email,
        to_email: 'ludovicdechavagnac@gmail.com',
        message: form.message
      }, 'n_3Y21DPibrkbddss');
      setForm({
        name: '',
        email: '',
        message: ''
      })
      setFormStatus({ type: 'success', message: 'Your message has been sent successfully.' });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setFormStatus({ type: 'error', message: 'Unable to send your message. Please try again or email me directly.' });
    } finally {
      setLoading(false);
    }
  }

  const terminalSrc = (isMobile || isSmall)
    ? `${baseUrl}assets/terminal/terminal1-phone.png`
    : isTablet
      ? `${baseUrl}assets/terminal/terminal1-tablet.png`
      : `${baseUrl}assets/terminal/terminal1.png`;
  const terminalImageFit = isMobile || isSmall || isTablet ? 'object-cover' : 'object-contain';

  return (
    <section className="c-space min-h-dvh flex flex-col pt-20 pb-20" id="Contact">
      <div className="relative flex-1 min-h-[calc(100dvh-10rem)] flex items-center justify-center">
        <div className="dev-container">
          <picture className="absolute inset-0 block">
            <source
              media="(max-width: 767px) and (max-height: 700px)"
              srcSet={`${baseUrl}assets/terminal/terminal1-tablet.png`}
            />
            <img
              src={terminalSrc}
              alt="terminal background"
              className={`contact-terminal-image h-full w-full ${terminalImageFit} object-center`}
            />
          </picture>
          <div className={(isMobile) ? "contact-container-phone" : "contact-container"}>
            <h1 tabIndex={-1} className="contact-heading">Contact Me</h1>
            <p className="contact-description mt-2">Whether you&apos;re looking to build a new website, improve your existing platform, or bring a unique project to life, I&apos;m here to help.</p>
            <form onSubmit={handleSubmit} className="mt-4 sm:mt-6 flex flex-col gap-3 sm:gap-4">
              <label className="space-y-2">
                <span className="field-label">Full Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  className="field-input"
                  placeholder="John Doe"
                />
              </label>
              <label className="space-y-2">
                <span className="field-label">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="field-input"
                  placeholder="johndoe@gmail.com"
                />
              </label>
              <label className="space-y-2">
                <span className="field-label">Your message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={2}
                  className="field-input min-h-16 resize-none"
                  placeholder="Tell me about your project..."
                />
              </label>
              {formStatus.message && (
                <p role={formStatus.type === 'error' ? 'alert' : 'status'} aria-live="polite" className="text-white-600">
                  {formStatus.message}
                </p>
              )}
              <button className="field-btn" type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
                <img src={`${baseUrl}assets/tools/arrow-up.png`} alt="" className="field-btn_arrow" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

Contact.propTypes = {
  isSmall: PropTypes.bool,
  isMobile: PropTypes.bool,
  isTablet: PropTypes.bool,
};

export default Contact
