import { services } from '../../data/services.js';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator.js';
import './Services.css';

const Services = ({ ref, activeId, onSelect }) => {
  const { listRef, itemRef, indicatorStyle } = useSlidingIndicator(activeId);

  return (
    <div
      ref={ref}
      className="services"
      role="group"
      aria-label="Services"
    >
      <div ref={listRef} className="services__list">
        <span
          className="services__indicator"
          aria-hidden="true"
          style={indicatorStyle}
        />

        {services.map((service) => (
          <button
            key={service.id}
            ref={itemRef(service.id)}
            type="button"
            className="services__button"
            aria-pressed={activeId === service.id}
            aria-controls="service-detail"
            onClick={() => onSelect(service.id)}
          >
            {service.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Services;
