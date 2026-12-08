const questions = [
  {
    question: 'How do we get started?',
    answer:
      'We start with a conversation about your setup, the problems you’re facing, and what you want to improve. Then we agree on the scope and next steps.',
  },
  {
    question: 'What kind of projects do you work on?',
    answer:
      'I help with infrastructure takeovers, CI/CD pipeline design, DevSecOps, faster deployments, and practical uses of AI in delivery workflows.',
  },
  {
    question: 'Can you work with our existing infrastructure?',
    answer:
      'Yes. We can build on your existing tools and infrastructure, identify what needs attention, and make improvements without replacing everything.',
  },
  {
    question: 'Can you help with an existing project?',
    answer:
      'Absolutely. Whether you need to take over an undocumented platform, fix unreliable pipelines, or improve security, we can start from where you are.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'It depends on the scope, complexity, and access needed. After reviewing your setup, I can suggest a realistic timeline and break the work into manageable steps.',
  },
  {
    question: 'What if I’m not sure what I need yet?',
    answer:
      'That’s fine. Tell me what feels slow, fragile, or frustrating. We can investigate together and decide which improvements would make the biggest difference.',
  },
];

import { useState } from 'react';
import BlockReveal from '../../components/BlockReveal/BlockReveal.jsx';
import CalendlyBooking from '../../components/CalendlyBooking/CalendlyBooking.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import RollingLetters from '../../components/RollingLetters/RollingLetters.jsx';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator.js';
import './Contact.css';

const serviceOptions = [
  'Takeover',
  'Design',
  'Security',
  'Speed-up',
  'AI',
  'Something else',
];

const workModeOptions = [
  'On-site',
  'Hybrid',
  'Remote',
];

const Contact = () => {
  // Only one work mode can be chosen, so its square slides like the services menu (hidden until the first choice).
  const [workMode, setWorkMode] = useState(null);
  const {
    listRef: workModeListRef,
    itemRef: workModeItemRef,
    indicatorStyle: workModeIndicatorStyle,
  } = useSlidingIndicator(workMode);

  // Several FAQ answers can be open at the same time.
  const [openQuestions, setOpenQuestions] = useState(() => new Set());
  const toggleQuestion = (index) => {
    setOpenQuestions((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <>
      <main className="contact-page">
        <div className="contact-page__content block-reveal-host">
          <h1 className="contact-page__title">Let’s talk</h1>

          <div className="contact-page__photo">
            {/* The browser picks the smallest WebP that is sharp at the shown width; the JPEG is
                only a fallback for browsers without WebP. Originals live in /originals. */}
            <picture>
              <source
                type="image/webp"
                srcSet="/images/contact-640.webp 640w, /images/contact-960.webp 960w, /images/contact-1280.webp 1280w"
                sizes="min(100vw - 48px, 640px)"
              />
              <img
                className="contact-page__image"
                src="/images/contact.jpg"
                alt="Anton Balog"
                width="960"
                height="1276"
                decoding="async"
              />
            </picture>
          </div>

          <CalendlyBooking />

          <header className="contact-page__header">
            <h2 className="contact-page__heading">
              Tell me about your project.
            </h2>

            <p className="contact-page__intro">
              Better infrastructure. Smoother deployments. Fewer surprises.
              Tell me what you’re working on.
            </p>
          </header>

          <form
            className="contact-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="contact-form__row">
              <label className="contact-form__field">
                <span>Full name *</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="contact-form__field">
                <span>Email *</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <fieldset className="contact-form__group">
              <legend>What do you need help with?</legend>

              {/* Several can be ticked: each ticked option shows its own square */}
              <div className="contact-form__choices">
                {serviceOptions.map((service) => (
                  <label key={service} className="contact-form__choice">
                    <input
                      type="checkbox"
                      name="services"
                      value={service}
                    />
                    <span>{service}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="contact-form__field">
              <span>Tell me about your project *</span>
              <textarea
                name="message"
                rows={5}
                required
              />
            </label>

            <fieldset className="contact-form__group">
              <legend>How would you like to work together?</legend>

              <div
                ref={workModeListRef}
                className="contact-form__choices contact-form__choices--single"
              >
                <span
                  className="contact-form__indicator"
                  aria-hidden="true"
                  style={workModeIndicatorStyle}
                />

                {workModeOptions.map((mode) => (
                  <label
                    key={mode}
                    ref={workModeItemRef(mode)}
                    className="contact-form__choice"
                  >
                    <input
                      type="radio"
                      name="workMode"
                      value={mode}
                      checked={workMode === mode}
                      onChange={() => setWorkMode(mode)}
                    />
                    <span>{mode}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="contact-form__field">
              <span>How did you find me?</span>
              <input type="text" name="referral" />
            </label>

            <div className="contact-form__footer">
              <button
                className="contact-form__submit rolling-hover"
                aria-label="Send inquiry"
                type="submit"
                disabled
                aria-describedby="contact-form-note"
              >
                <span className="rolling-text">
                  <RollingLetters words={['Send inquiry']} classPrefix="rolling" />
                </span>
                <span aria-hidden="true">→</span>
              </button>

              <p id="contact-form-note" className="contact-form__note">
                Sending is not connected yet.
              </p>
            </div>
          </form>
          <section className="contact-faq" aria-labelledby="contact-faq-title">
            <h2 id="contact-faq-title" className="contact-faq__title">
              Questions, answered
            </h2>

            <div className="contact-faq__list">
              {questions.map(({ question, answer }, index) => {
                const isOpen = openQuestions.has(index);

                return (
                  <div
                    key={question}
                    className={`contact-faq__item${isOpen ? ' is-open' : ''}`}
                  >
                    <h3 className="contact-faq__question-heading">
                      <button
                        type="button"
                        id={`faq-question-${index}`}
                        className="contact-faq__question"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => toggleQuestion(index)}
                      >
                        <span>{question}</span>
                        <span className="contact-faq__icon" aria-hidden="true" />
                      </button>
                    </h3>

                    {/* Closed answers stay in the page for the animation, but inert keeps
                        them out of reach for keyboard and screen readers. */}
                    <div
                      id={`faq-panel-${index}`}
                      className="contact-faq__panel"
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      inert={!isOpen}
                    >
                      <div className="contact-faq__panel-inner">
                        <p className="contact-faq__answer">{answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <BlockReveal />
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Contact;