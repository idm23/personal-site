import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the top whenever the page changes. Shows nothing.
 *
 * @see https://reacttraining.com/react-router/web/guides/scroll-restoration/scroll-to-top
 * @returns {null}
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
