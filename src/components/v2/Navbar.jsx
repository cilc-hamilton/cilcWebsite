import ContentBoundary from "../../layouts/ContentBoundary";
import Button from "./Button";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const Navbar = () => {
  const linkMap = [
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Programmes",
      href: "/programmes",
    },
    {
      label: "Resources",
      href: "/resources",
    },
    {
      label: "Get involved",
      href: "/get-involved",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ];

  return (
    <div className="bg-warm-white w-full sticky top-0 z-50 border-b border-warm-stone shadow-lg">
      <ContentBoundary>
        <ContentBoundary mode="section" className="py-4">
          <div className="flex w-full justify-between">
            <Link to="/" className="flex gap-3 items-center hover:opacity-80">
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
              {linkMap.map((link) => (
                <NavLink href={link.href} label={link.label} />
              ))}
              <Link to="/get-involved">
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
    </div>
  );
};

const NavLink = ({ href, label }) => {
  return (
    <Link to={href} className="text-royal-purple text-sm hover:opacity-80">
      {label}
    </Link>
  );
};

export default Navbar;
