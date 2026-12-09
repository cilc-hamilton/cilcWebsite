import ContentBoundary from "../../layouts/ContentBoundary";
import Button from "./Button";
import LanguagePicker from "./LanguagePicker";
import navLinks from "./navLinks";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Link, NavLink as RouterNavLink } from "react-router-dom";
import { FiArrowUpRight, FiGlobe, FiX } from "react-icons/fi";
import languages from "../../data/v2/languages";
import { loadGoogleTranslate, useLanguage } from "../../utils/googleTranslate";

const Navbar = () => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const currentLanguage = useLanguage();
  const languageShort = languages.find(
    (language) => language.code === currentLanguage,
  )?.short;

  // lock page scroll and allow Escape to close while the pop-up is open
  useEffect(() => {
    if (!isLanguageOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsLanguageOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLanguageOpen]);

  const openLanguage = () => {
    loadGoogleTranslate();
    setIsLanguageOpen(true);
  };

  return (
    <div className="hidden lg:block bg-warm-white w-full sticky top-0 z-50 border-b border-warm-stone shadow-lg">
      <ContentBoundary>
        <ContentBoundary mode="section" className="py-4">
          <div className="flex w-full justify-between">
            <Link to="/v2" className="flex gap-3 items-center hover:opacity-80">
              <img
                src="/images/v2/cilc-logo.png"
                alt="CILC Logo"
                className="h-[54px]"
              />
              <div className="flex flex-col font-lora text-royal-purple leading-5.5 font-medium text-lg">
                <span>Children's International</span>
                <span>Learning Centre</span>
              </div>
            </Link>
            <div className="gap-7 items-center hidden lg:flex">
              {navLinks.map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} />
              ))}
              <button
                onClick={openLanguage}
                aria-label="Choose language"
                aria-haspopup="dialog"
                translate="no"
                className="notranslate flex items-center gap-1.5 bg-transparent p-0 text-royal-purple text-sm font-semibold cursor-pointer hover:opacity-80"
              >
                <FiGlobe size={18} strokeWidth={1.75} />
                {languageShort}
              </button>
              <Link to="/v2/get-involved">
                <Button>
                  <div className="flex items-center gap-2">
                    <span>Donate</span>{" "}
                    <FiArrowUpRight size={18} strokeWidth={2} />
                  </div>
                </Button>
              </Link>
            </div>
          </div>
        </ContentBoundary>
      </ContentBoundary>

      {/* Language pop-up */}
      <div
        onClick={() => setIsLanguageOpen(false)}
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center bg-[rgba(28,20,51,0.6)] p-6 transition-[opacity,visibility] duration-300",
          isLanguageOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose your language"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative w-full max-w-[560px] rounded-3xl bg-warm-white p-8 shadow-2xl transition-transform duration-300",
            isLanguageOpen ? "translate-y-0" : "translate-y-4",
          )}
        >
          <button
            onClick={() => setIsLanguageOpen(false)}
            aria-label="Close language picker"
            className="absolute top-6 right-6 flex size-9 items-center justify-center rounded-full bg-transparent p-0 text-royal-purple cursor-pointer hover:bg-lavender-mist"
          >
            <FiX size={22} strokeWidth={1.75} />
          </button>
          <LanguagePicker
            onSelect={() => setIsLanguageOpen(false)}
            listClassName="grid-cols-2"
          />
        </div>
      </div>
    </div>
  );
};

// the current page's link is bold and underlined
const NavLink = ({ href, label }) => {
  return (
    <RouterNavLink
      to={href}
      className={({ isActive }) =>
        cn(
          "text-royal-purple text-sm hover:opacity-80",
          isActive && "font-medium underline underline-offset-6",
        )
      }
    >
      {label}
    </RouterNavLink>
  );
};

export default Navbar;
