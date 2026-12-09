import Section from "../../layouts/Section";
import { cn } from "cn";

// Title block at the top of inner pages: label + large heading, with a short
// description beside it (desktop) or underneath it (mobile / stacked).
const PageHero = ({ label, title, children, stacked = false, className }) => {
  return (
    <Section
      className={cn("bg-warm-white", className)}
      contentBoundaryClassName="pt-12 pb-8 lg:pt-18 lg:pb-10"
    >
      <div
        className={cn(
          "flex flex-col gap-5",
          !stacked && "lg:flex-row lg:items-end lg:justify-between lg:gap-20",
        )}
      >
        <div className="flex flex-col gap-4">
          <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
            {label}
          </span>
          <h1 className="text-royal-purple text-[40px] leading-12 lg:text-[52px] lg:leading-[62px] text-left">
            {title}
          </h1>
        </div>
        <p
          className={cn(
            "text-forest-olive text-base leading-[26px]",
            stacked ? "lg:max-w-[640px]" : "lg:max-w-[440px]",
          )}
        >
          {children}
        </p>
      </div>
    </Section>
  );
};

export default PageHero;
