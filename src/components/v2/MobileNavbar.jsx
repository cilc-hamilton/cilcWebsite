import Button from "./Button";
import LanguagePicker from "./LanguagePicker";
import navLinks from "./navLinks";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Link, NavLink } from "react-router-dom";
import {
  FiArrowUpRight,
  FiGlobe,
  FiHeart,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { PiHandHeart } from "react-icons/pi";
import languages from "../../data/v2/languages";
import { loadGoogleTranslate, useLanguage } from "../../utils/googleTranslate";

const MobileNavbar = () => {
  // which drawer is open: null, "menu" or "language"
  const [drawer, setDrawer] = useState(null);
  // what the drawer shows; kept while it slides closed so it doesn't jump
  const [drawerContent, setDrawerContent] = useState("menu");
  const isOpen = drawer !== null;

  const currentLanguage = useLanguage();
  const languageShort = languages.find(
    (language) => language.code === currentLanguage,
  )?.short;

  // lock page scroll and allow Escape to close while the drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDrawer(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeDrawer = () => setDrawer(null);

  const toggleDrawer = (mode) => {
    if (drawer === mode) {
      closeDrawer();
      return;
    }
    if (mode === "language") loadGoogleTranslate();
    setDrawer(mode);
    setDrawerContent(mode);
  };

  return (
    <div className="lg:hidden">
      {/* Scrim */}
      <div
        onClick={closeDrawer}
        className={cn(
          "fixed inset-0 z-40 bg-[rgba(28,20,51,0.6)] transition-[opacity,visibility] duration-300",
          isOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      />

      {/* Bottom bar + drawer. Only the 72px bar peeks out while closed */}
      <nav
        aria-label="Mobile navigation"
        className={cn(
          "fixed bottom-0 inset-x-0 z-50 rounded-t-3xl bg-warm-white drop-shadow-[0_-8px_14px_rgba(31,20,64,0.18)] transition-transform duration-300 ease-out",
          isOpen ? "translate-y-0" : "translate-y-[calc(100%-72px)]",
        )}
      >
        <div
          className={cn(
            "relative flex h-[72px] items-center px-5 pt-3 pb-3.5 rounded-t-3xl border-t",
            isOpen
              ? "bg-warm-white border-transparent"
              : "bg-linear-to-b from-white to-[#f6f1e6] border-[#e6e0d3]",
          )}
        >
          <div
            className={cn(
              "flex flex-1 items-center gap-4 transition-opacity duration-300",
              isOpen && "invisible opacity-0",
            )}
          >
            <Link to="/v2/get-involved" aria-label="Donate">
              <NavItem>
                <PiHandHeart size={24} />
              </NavItem>
            </Link>
            <Link to="/v2/contact" aria-label="Contact">
              <NavItem>
                <FiMail size={24} strokeWidth={1.75} />
              </NavItem>
            </Link>
          </div>

          <div className="w-28 shrink-0" />
          <Link
            to="/v2"
            onClick={closeDrawer}
            aria-label="CILC home"
            className="absolute left-1/2 -top-[29px] -translate-x-1/2 flex size-[72px] items-center justify-center rounded-full border-3 border-[#ede6f5] bg-white drop-shadow-[0_6px_7px_rgba(31,20,64,0.22)]"
          >
            <img
              src="/images/v2/cilc-logo.png"
              alt="CILC Logo"
              className="size-14 rounded-full"
            />
          </Link>

          <div className="flex flex-1 items-center justify-end gap-4">
            <button
              onClick={() => toggleDrawer("language")}
              aria-label={
                drawer === "language"
                  ? "Close language picker"
                  : "Choose language"
              }
              aria-expanded={drawer === "language"}
              translate="no"
              className={cn(
                "notranslate bg-transparent p-0 cursor-pointer transition-opacity duration-300",
                drawer === "menu" && "invisible opacity-0",
              )}
            >
              <NavItem>
                {drawer === "language" ? (
                  <FiX size={24} strokeWidth={1.75} />
                ) : (
                  <div className="flex items-center gap-2">
                    <FiGlobe size={24} strokeWidth={1.75} />
                    <span className="text-sm font-semibold">
                      {languageShort}
                    </span>
                  </div>
                )}
              </NavItem>
            </button>
            <button
              onClick={() => toggleDrawer("menu")}
              aria-label={drawer === "menu" ? "Close menu" : "Open menu"}
              aria-expanded={drawer === "menu"}
              className={cn(
                "bg-transparent p-0 cursor-pointer transition-opacity duration-300",
                drawer === "language" && "invisible opacity-0",
              )}
            >
              <NavItem>
                {drawer === "menu" ? (
                  <FiX size={24} strokeWidth={1.75} />
                ) : (
                  <FiMenu size={24} strokeWidth={1.75} />
                )}
              </NavItem>
            </button>
          </div>
        </div>

        <div
          className={cn(
            "px-6 pt-6 pb-8 transition-[visibility] duration-300",
            isOpen ? "visible" : "invisible",
          )}
        >
          {drawerContent === "menu" ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    onClick={closeDrawer}
                    className="flex h-16 items-center justify-between border-b border-warm-stone font-lora text-[30px] text-royal-purple hover:opacity-80"
                  >
                    {({ isActive }) => (
                      <>
                        {/* the current page is bold and underlined */}
                        <span
                          className={cn(
                            isActive &&
                              "font-medium underline decoration-2 underline-offset-6",
                          )}
                        >
                          {link.label}
                        </span>
                        <FiArrowUpRight size={22} strokeWidth={1.75} />
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <Link to="/v2/contact" onClick={closeDrawer}>
                  <Button className="flex w-full min-h-[50px] items-center justify-center gap-4 rounded text-[15px] font-semibold">
                    Enquire about a programme
                    <FiArrowUpRight size={18} strokeWidth={2} />
                  </Button>
                </Link>
                <Link to="/v2/get-involved" onClick={closeDrawer}>
                  <Button
                    variant="outlinePurple"
                    className="flex w-full h-[50px] items-center justify-center gap-3 rounded text-[15px]"
                  >
                    <FiHeart size={18} strokeWidth={2} />
                    Donate
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <LanguagePicker
              onSelect={closeDrawer}
              listClassName="max-h-[55vh] overflow-y-auto pr-1"
            />
          )}
        </div>
      </nav>
    </div>
  );
};

const NavItem = ({ children }) => {
  return (
    <div className="flex flex-col items-center gap-1.5 text-royal-purple">
      {children}
      <div className="h-[3px] w-12 rounded-xs bg-royal-purple" />
    </div>
  );
};

export default MobileNavbar;
