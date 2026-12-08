import { Link } from 'react-router';
import RollingLetters from '../RollingLetters/RollingLetters.jsx';
import './Logo.css';

const LOGO_WORDS = ['ANTON', 'BALOG'];

const Logo = () => {
  return (
    <Link to="/" className="logo" aria-label="Anton Balog">
      <RollingLetters words={LOGO_WORDS} classPrefix="logo" />
    </Link>
  );
};

export default Logo;
