import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the previous page's scroll position, so start each new
// page at the top, or at the #anchor if the link has one
// (e.g. /v2/contact?message=festivals-of-light#contact).
// Changing only the ?query on the same page doesn't jump.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  // null so the first render counts as a new page
  const previousPathname = useRef(null);

  useLayoutEffect(() => {
    const isSamePage = previousPathname.current === pathname;
    previousPathname.current = pathname;
    const target = hash && document.getElementById(hash.slice(1));

    // Same page, new #anchor (e.g. the Resources page's section cards):
    // let the global smooth scrolling in index.css handle it. Forcing
    // "instant" here would cut short the smooth scroll the browser started.
    if (isSamePage) {
      if (target) target.scrollIntoView({ block: "start" });
      return;
    }

    // New page: "instant" skips the global smooth scrolling
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
