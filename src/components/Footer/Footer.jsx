import './Footer.css';

const FIRST_YEAR = 2022;

// Site footer; the second year is the current one, so it never needs updating.
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p className="site-footer__content">
        {/* Non-breaking spaces keep "s. r. o." together on narrow screens */}
        © {FIRST_YEAR}–{currentYear} Anton Balog s.&nbsp;r.&nbsp;o. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
