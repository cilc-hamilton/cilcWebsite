import ContentBoundary from "../../layouts/ContentBoundary";
import Button from "./Button";
import navLinks from "./navLinks";
import { Link } from "react-router-dom";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { donateLinks, email, phone, socials } from "../../data/v2/contact";

const socialHref = (name) =>
  socials.find((social) => social.name === name).href;

// the design shows X as text only, so it has no icon
const connectLinks = [
  {
    label: "CILC.HamOnt",
    href: socialHref("Facebook"),
    icon: <FiFacebook size={16} strokeWidth={2} />,
    external: true,
  },
  {
    label: "CILC_HamOnt",
    href: socialHref("Instagram"),
    icon: <FiInstagram size={16} strokeWidth={2} />,
    external: true,
  },
  {
    label: "X · @CILC_HamOnt",
    href: socialHref("X"),
    external: true,
  },
  {
    label: email,
    href: `mailto:${email}`,
    icon: <FiMail size={16} strokeWidth={2} />,
  },
  {
    label: phone.label,
    href: phone.href,
    icon: <FiPhone size={16} strokeWidth={2} />,
  },
];

// Scrolls back up (smoothly, via the scroll-behavior rule in index.css) and
// moves keyboard focus to the top of the page
const scrollToTop = () => {
  document.getElementById("page-top")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
};

const footerButtonStyle = "flex min-h-[50px] items-center justify-center gap-4 px-[22px] py-3.5 text-[15px]";
const columnLabelStyle = "text-pale-lime text-xs tracking-[1.5px] uppercase";
const smallPrintStyle = "lg:w-auto text-warm-white/80 text-xs leading-[1.6]";
const footerLinkStyle = "text-ivory text-[15px] hover:underline underline-offset-4";

const Footer = () => {
  return (
    <footer className="bg-royal-purple w-full text-warm-white">
      <ContentBoundary>
        {/* extra bottom padding on mobile clears the fixed bottom navigation */}
        <ContentBoundary
          mode="section"
          className="relative flex flex-col gap-10 pt-20 pb-[104px] lg:pt-16 lg:pb-8"
        >
          {/* mobile only, in the top-right corner as in the design */}
          <div className="absolute top-6 right-6 lg:hidden">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2.5 rounded-sm border border-warm-white bg-transparent py-2.5 pr-4 pl-[18px] text-sm font-semibold text-warm-white cursor-pointer transition-colors hover:bg-warm-white hover:text-royal-purple"
            >
              Back to top <FiArrowUp size={16} strokeWidth={2} />
            </button>
          </div>
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
            <div className="flex flex-col gap-3 lg:w-[440px]">
              <Link to="/v2" className="flex w-fit items-center gap-3">
                <img
                  src="/images/v2/cilc-logo.png"
                  alt=""
                  loading="lazy"
                  className="size-[42px] lg:size-[54px] shrink-0 rounded-full ring-3 ring-white"
                />
                <span className="font-lora font-medium text-ivory lg:text-warm-white text-sm lg:text-[19px] leading-[1.2] max-w-[151px] lg:max-w-[230px]">
                  Children's International Learning Centre
                </span>
              </Link>
              <h2 className="text-warm-white text-[28px] lg:text-[32px] leading-[1.16] tracking-[-0.6px] text-left">
                Be part of a world of care.
              </h2>
              <p className="text-warm-white/85 text-[15px] leading-[1.55]">
                Together, we can help children grow up curious, caring and
                connected to the wider world.
              </p>
              <div className="flex gap-3">
                <Link to="/v2/get-involved">
                  <Button variant="primaryLight" className={footerButtonStyle}>
                    Get involved
                  </Button>
                </Link>
                <a
                  href={donateLinks.canadaHelps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outlineLight" className={footerButtonStyle}>
                    Donate <FiArrowUpRight size={18} strokeWidth={2} />
                  </Button>
                </a>
              </div>
            </div>
            <div className="flex gap-12 lg:gap-28">
              <nav aria-label="Footer" className="flex flex-col gap-5">
                <span className={columnLabelStyle}>Explore</span>
                <ul className="flex flex-col gap-3.5 list-none text-[15px] leading-normal">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className={footerLinkStyle}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex flex-col gap-5">
                <span className={columnLabelStyle}>Connect</span>
                <ul className="flex flex-col gap-3.5 list-none text-[15px] leading-normal">
                  {connectLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...(link.external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className={`flex items-center gap-2.5 whitespace-nowrap ${footerLinkStyle}`}
                      >
                        {link.icon}
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="h-px w-full bg-white/25 lg:bg-warm-white/40" />
          {/* text sizes sit on the <p>s: the legacy global p rule would override them */}
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <p className={smallPrintStyle}>
              Hamilton, Ontario · Established 1970 · A non-profit charitable
              organization
            </p>
            <p className={smallPrintStyle}>
              © {new Date().getFullYear()} Children's International Learning
              Centre
            </p>
          </div>
        </ContentBoundary>
      </ContentBoundary>
    </footer>
  );
};

export default Footer;
