import { useLayoutEffect, useRef, useState } from 'react';
import './BlockReveal.css';

const TILE_SIZE = 80;

// Reveal timing: tiles pop in over FILL_MS, the area stays full until CLEAR_START_MS,
// then tiles pop out over CLEAR_MS. Keep FILL_MS in sync with the content hold in BlockReveal.css.
const FILL_MS = 400;
const CLEAR_START_MS = 450;
const CLEAR_MS = 600;

// Deterministic pseudo-random number in [0, 1), so rendering stays pure.
const hash = (index, seed) => {
  const x = Math.sin(index * 12.9898 + seed) * 43758.5453;
  return x - Math.floor(x);
};

// Yellow tiles that fill the parent, then clear to reveal it. Plays once on mount.
// Usage: give the parent the class "block-reveal-host" and render <BlockReveal /> as its last child.
const BlockReveal = () => {
  const overlayRef = useRef(null);
  const [grid, setGrid] = useState(null);
  const [done, setDone] = useState(false);

  // While revealing, the parent carries data-revealing (which holds its content hidden, see CSS).
  // It is removed once, when the reveal ends or keyboard focus enters the content, and the tiles
  // are unmounted, so nothing can restart the animation later. React doesn't manage this attribute,
  // so re-renders of the parent leave it alone.
  useLayoutEffect(() => {
    const host = overlayRef.current?.parentElement;
    if (!host) return;

    const finish = () => {
      delete host.dataset.revealing;
      setDone(true);
    };

    host.dataset.revealing = '';
    const timer = setTimeout(finish, CLEAR_START_MS + CLEAR_MS + 50);
    host.addEventListener('focusin', finish);

    return () => {
      clearTimeout(timer);
      host.removeEventListener('focusin', finish);
      delete host.dataset.revealing;
    };
  }, []);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const updateGrid = () => {
      const columns = Math.max(
        1,
        Math.ceil(overlay.clientWidth / TILE_SIZE)
      );
      const rows = Math.max(
        1,
        Math.ceil(overlay.clientHeight / TILE_SIZE)
      );

      setGrid((previous) =>
        previous?.columns === columns && previous?.rows === rows
          ? previous
          : { columns, rows }
      );
    };

    updateGrid();

    const observer = new ResizeObserver(updateGrid);
    observer.observe(overlay);

    return () => observer.disconnect();
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="block-reveal"
      aria-hidden="true"
      style={{
        '--tile-size': `${TILE_SIZE}px`,
        '--tile-columns': grid?.columns ?? 1,
      }}
    >
      {grid &&
        Array.from({ length: grid.columns * grid.rows }, (_, index) => (
          <span
            key={index}
            className="block-reveal__tile"
            style={{
              '--tile-in': `${Math.round(hash(index, 1) * FILL_MS)}ms`,
              '--tile-out': `${Math.round(CLEAR_START_MS + hash(index, 2) * CLEAR_MS)}ms`,
            }}
          />
        ))}
    </div>
  );
};

export default BlockReveal;
