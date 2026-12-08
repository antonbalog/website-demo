import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router';
import { services } from '../../data/services.js';
import BlockReveal from '../BlockReveal/BlockReveal.jsx';
import RollingLetters from '../RollingLetters/RollingLetters.jsx';
import ServiceOverview from '../ServiceOverview/ServiceOverview.jsx';
import './ServiceDetail.css';

const sections = [
  { key: 'context', label: 'Context' },
  { key: 'work', label: 'What I did' },
  { key: 'results', label: 'What changed' },
];

const ServiceDetail = ({ ref, serviceId, onSelect }) => {
  const service = services.find((s) => s.id === serviceId);
  const mainRef = useRef(null);

  // App remounts this component on every selection, so this runs each time a service is picked.
  // Scroll after render: on desktop offsetTop is 0, in the stacked layout the text sits below the menu.
  useLayoutEffect(() => {
    if (!serviceId) return;
    window.scrollTo({ top: mainRef.current.offsetTop });
  }, [serviceId]);

  return (
    <main ref={mainRef} id="service-detail" className="service-detail">
      {!service && <ServiceOverview onSelect={onSelect} />}

      {service && (
        <article
          key={service.id}
          ref={ref}
          className="service-detail__content block-reveal-host"
        >
          <h2 className="service-detail__title">{service.title}</h2>

          <p className="service-detail__summary">
            {service.summary}
          </p>

          {sections.map(({ key, label }) =>
            service[key] && (
              <section key={key} className="service-detail__section">
                <h3>{label}</h3>

                {service[key].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </section>
            )
          )}

          <Link
            to="/contact"
            className="service-detail__cta rolling-hover"
            aria-label="Need something similar?"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            <span className="rolling-text">
              <RollingLetters words={['Need something similar?']} classPrefix="rolling" />
            </span>
            <span aria-hidden="true">→</span>
          </Link>

          <BlockReveal />
        </article>
      )}
    </main>
  );
};

export default ServiceDetail;