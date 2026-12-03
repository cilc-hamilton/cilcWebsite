import { cn } from "cn";

const ContentBoundary = ({ children, className, mode = "page" }) => {
  let boundaryStyle = "";
  if (mode == "page") boundaryStyle = "w-full max-w-[1440px]";
  if (mode == "section") boundaryStyle = "w-full py-16 px-6 lg:px-20";

  return (
    <div className="flex w-full justify-center">
      <div className={cn(boundaryStyle, className)}>{children}</div>
    </div>
  );
};

export default ContentBoundary;
