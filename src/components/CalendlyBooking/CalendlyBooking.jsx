import { useEffect, useState } from 'react';
import RollingLetters from '../RollingLetters/RollingLetters.jsx';
import './CalendlyBooking.css';

// Permanent event link (not a single-use /d/… link, which stops working after one booking)
const CALENDLY_URL = 'https://calendly.com/antonbalog/intro';
const FALLBACK_HEIGHT = 700;

// Builds the inline-embed URL with the site's colours for the current theme
// (no yellow: the accent inside the calendar uses the text colour).
const embedUrl = () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  const background = dark ? '111111' : 'ffffff';
  const text = dark ? 'ffffff' : '111111';
  const params = new URLSearchParams({
    embed_type: 'Inline',
    embed_domain: window.location.host,
    background_color: background,
    text_color: text,
    primary_color: text,
  });
  return `${CALENDLY_URL}?${params}`;
};

// "Book a call" block. Nothing is loaded from Calendly until the visitor clicks the button.
const CalendlyBooking = () => {
  const [src, setSrc] = useState(null);
  const [height, setHeight] = useState(FALLBACK_HEIGHT);

  // The embedded page reports its height, so the iframe can grow to fit without inner scrolling.
  useEffect(() => {
    if (!src) return;

    const handleMessage = (event) => {
      if (event.origin !== 'https://calendly.com') return;
      if (event.data?.event === 'calendly.page_height') {
        const reported = parseInt(event.data.payload?.height, 10);
        if (reported > 0) setHeight(reported);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [src]);

  return (
    <section className="booking" aria-labelledby="booking-title">
      <h2 id="booking-title" className="booking__heading">
        Prefer call?
      </h2>

      <p className="booking__intro">Book a 15-minute intro call.</p>

      {src ? (
        <iframe
          className="booking__calendar"
          src={src}
          title="Book an intro call with Anton Balog"
          style={{ height }}
        />
      ) : (
        <>
          <button
            type="button"
            className="booking__button rolling-hover"
            aria-label="Book a call"
            onClick={() => setSrc(embedUrl())}
          >
            <span className="rolling-text">
              <RollingLetters words={['Book a call']} classPrefix="rolling" />
            </span>
            <span aria-hidden="true">→</span>
          </button>

          <p className="booking__note">Opens Calendly’s booking calendar.</p>
        </>
      )}
    </section>
  );
};

export default CalendlyBooking;
