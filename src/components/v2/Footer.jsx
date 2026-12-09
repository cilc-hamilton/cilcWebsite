import ContentBoundary from "../../layouts/ContentBoundary";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { email, phone, socials } from "../../data/v2/contact";

const socialHref = (name) =>
  socials.find((social) => social.name === name).href;

const footerLinks = [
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
    label: "@CILC_HamOnt",
    desktopPrefix: "X · ",
    href: socialHref("X"),
    // the desktop design shows X as text only
    icon: <FaXTwitter size={14} />,
    hideIconOnDesktop: true,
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

const Footer = () => {
  return (
    <footer className="bg-royal-purple w-full text-warm-white">
      <ContentBoundary>
        {/* extra bottom padding on mobile clears the fixed bottom navigation */}
        <ContentBoundary
          mode="section"
          className="flex flex-col gap-10 pt-8 pb-[104px] lg:pt-10 lg:pb-8"
        >
          <div className="flex justify-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 rounded-full border border-warm-white/40 bg-transparent px-5 py-2.5 text-sm font-semibold text-warm-white cursor-pointer transition-colors hover:bg-warm-white hover:text-royal-purple"
            >
              Back to top <FiArrowUp size={16} strokeWidth={2.5} />
            </button>
          </div>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 lg:max-w-[650px]">
              <span className="text-pale-lime text-xs uppercase">
                Contact CILC
              </span>
              <h2 className="text-mint-cream text-[32px] leading-10 lg:text-[46px] lg:leading-[54px] text-left">
                Let's start a conversation.
              </h2>
              <a
                href={`mailto:${email}`}
                className="flex w-fit items-center gap-2 text-warm-white text-xl lg:text-[25px] underline underline-offset-4 hover:opacity-80"
              >
                {email} <FiArrowUpRight size={22} strokeWidth={2} />
              </a>
            </div>
            <div className="flex flex-col gap-4 lg:gap-3.5">
              <span className="text-pale-lime text-xs font-semibold uppercase lg:hidden">
                Find us
              </span>
              <ul className="flex flex-col gap-4 lg:gap-3.5 list-none">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="flex items-center gap-3 lg:gap-2.5 text-ivory text-base lg:text-[15px] hover:opacity-80"
                    >
                      <span
                        className={
                          link.hideIconOnDesktop
                            ? "flex size-8 items-center justify-center rounded-full bg-warm-white/15 lg:hidden"
                            : "flex size-8 items-center justify-center rounded-full bg-warm-white/15 lg:size-4 lg:bg-transparent"
                        }
                      >
                        {link.icon}
                      </span>
                      <span>
                        {link.desktopPrefix && (
                          <span className="hidden lg:inline">
                            {link.desktopPrefix}
                          </span>
                        )}
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="h-px w-full bg-warm-white/40" />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/v2/cilc-logo.png"
                alt="CILC Logo"
                loading="lazy"
                className="size-[54px] shrink-0 rounded-full ring-3 ring-white"
              />
              <span className="font-lora font-medium text-warm-white text-[19px] leading-[1.2] max-w-[230px]">
                Children's International Learning Centre
              </span>
            </div>
            <div className="flex flex-col text-warm-white text-[13px] lg:text-xs leading-[1.6] lg:text-right">
              <span>Hamilton, Ontario · Established 1970</span>
              <span>Children's International Learning Centre</span>
              <span>A not-for-profit charitable organization</span>
            </div>
          </div>
        </ContentBoundary>
      </ContentBoundary>
    </footer>
  );
};

export default Footer;
