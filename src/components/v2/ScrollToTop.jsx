import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the previous page's scroll position, so start each new
// page at the top, or at the #anchor if the link has one
// (e.g. /v2/contact?message=festivals-of-light#contact).
// Changing only the ?query on the same page doesn't jump.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    // "instant" skips the global smooth scrolling for page changes
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
