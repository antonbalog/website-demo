import { NavLink } from 'react-router';
import RollingLetters from '../RollingLetters/RollingLetters.jsx';
import './ContactButton.css';

const ContactButton = () => {
  return (
    <NavLink
      to="/contact"
      className="contact-button rolling-hover"
      aria-label="Contact"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <RollingLetters words={['Contact']} classPrefix="rolling" />
    </NavLink>
  );
};

export default ContactButton;
