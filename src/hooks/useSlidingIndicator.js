import { useLayoutEffect, useRef, useState } from 'react';

const INDICATOR_SIZE = 8;

// Positions a square indicator next to the active item of a vertical menu and slides it between items.
// Usage: put `listRef` on the positioned list, `itemRef(key)` on each item, `indicatorStyle` on the indicator.
export const useSlidingIndicator = (activeKey) => {
  const listRef = useRef(null);
  const itemRefs = useRef(new Map());
  const previousKeyRef = useRef(null);
  const [indicator, setIndicator] = useState({ y: 0, instant: true });

  useLayoutEffect(() => {
    const list = listRef.current;
    const activeItem = itemRefs.current.get(activeKey);

    // Coming from "nothing selected" (or the first render): appear at the item instead of sliding.
    const instant = previousKeyRef.current == null;
    previousKeyRef.current = activeKey;

    if (!list || !activeItem) return;

    const updatePosition = () => {
      setIndicator({
        y: activeItem.offsetTop + activeItem.offsetHeight / 2 - INDICATOR_SIZE / 2,
        instant,
      });
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);
    observer.observe(list);
    itemRefs.current.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [activeKey]);

  const itemRef = (key) => (element) => {
    if (element) {
      itemRefs.current.set(key, element);
    } else {
      itemRefs.current.delete(key);
    }
  };

  const indicatorStyle = {
    transform: `translateY(${indicator.y}px)`,
    opacity: activeKey == null ? 0 : 1,
    transition: indicator.instant ? 'opacity 150ms ease' : undefined,
  };

  return { listRef, itemRef, indicatorStyle };
};
