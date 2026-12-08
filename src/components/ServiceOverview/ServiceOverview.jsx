import { services } from '../../data/services.js';
import BlockReveal from '../BlockReveal/BlockReveal.jsx';
import RollingLetters from '../RollingLetters/RollingLetters.jsx';
import './ServiceOverview.css';

// Big clickable service titles shown on the home page while nothing is selected.
const ServiceOverview = ({ onSelect }) => {
  return (
    <div className="service-overview block-reveal-host">
      <ul className="service-overview__list">
        {services.map((service) => (
          <li key={service.id}>
            <button
              type="button"
              className="service-overview__button rolling-hover"
              aria-label={service.title}
              onClick={() => onSelect(service.id)}
            >
              <RollingLetters words={[service.title]} classPrefix="rolling" />
            </button>
          </li>
        ))}
      </ul>

      <BlockReveal />
    </div>
  );
};

export default ServiceOverview;
