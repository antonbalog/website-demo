import { useEffect, useState } from 'react';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator.js';
import './ThemeSwitcher.css';

const themes = ['system', 'light', 'dark'];

const ThemeSwitcher = ({ hideOnMobile = false }) => {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      return themes.includes(saved) ? saved : 'system';
    } catch {
      return 'system';
    }
  });
  // Like the services menu, the square stays hidden until the first click.
  const [hasChosen, setHasChosen] = useState(false);
  const { listRef, itemRef, indicatorStyle } = useSlidingIndicator(
    hasChosen ? theme : null
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolvedTheme =
        theme === 'system'
          ? preference.matches
            ? 'dark'
            : 'light'
          : theme;

      document.documentElement.dataset.theme = resolvedTheme;
    };

    applyTheme();
    preference.addEventListener('change', applyTheme);

    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Theme switching still works if storage is unavailable.
    }

    return () => {
      preference.removeEventListener('change', applyTheme);
    };
  }, [theme]);

  return (
    <div
      className={'theme-switcher' + (hideOnMobile ? ' theme-switcher--desktop-only' : '')}
      role="group"
      aria-label="Colour theme"
    >
      <div ref={listRef} className="theme-switcher__list">
        <span
          className="theme-switcher__indicator"
          aria-hidden="true"
          style={indicatorStyle}
        />

        {themes.map((option) => (
          <button
            key={option}
            ref={itemRef(option)}
            type="button"
            className="theme-switcher__button"
            aria-pressed={theme === option}
            onClick={() => {
            setTheme(option);
            setHasChosen(true);
          }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeSwitcher;