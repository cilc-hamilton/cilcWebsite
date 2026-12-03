import { cn } from "cn";
import ContentBoundary from "./ContentBoundary";

const Section = ({
  children,
  className,
  contentBoundaryClassName,
  ...props
}) => {
  return (
    <section {...props} className={cn("", className)}>
      <ContentBoundary mode="section" className={contentBoundaryClassName}>
        {children}
      </ContentBoundary>
    </section>
  );
};

export default Section;
