import Section from "../../layouts/Section";
import Button from "./Button";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

// Lavender call-to-action strip shown at the bottom of inner pages
const CtaBanner = ({ title, text, buttonLabel, to }) => {
  return (
    <Section className="bg-lavender-mist" contentBoundaryClassName="lg:py-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-royal-purple text-[28px] leading-9 lg:text-[34px] lg:leading-11 text-left">
            {title}
          </h2>
          <p className="text-forest-olive text-sm lg:text-base">{text}</p>
        </div>
        <Link to={to} className="w-full lg:w-fit shrink-0">
          <Button
            size="lg"
            className="flex w-full items-center justify-center gap-2 text-warm-white"
          >
            {buttonLabel} <FiArrowRight size={18} strokeWidth={2} />
          </Button>
        </Link>
      </div>
    </Section>
  );
};

export default CtaBanner;
