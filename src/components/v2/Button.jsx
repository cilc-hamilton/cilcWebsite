import { cn } from "cn";

const Button = ({
  children,
  variant = "primaryPurple",
  className,
  ...props
}) => {
  const variantStyle = {
    primaryPurple: "bg-royal-purple text-white",
    primaryLime: "text-forest-green bg-pale-lime font-semibold",
    outlineTabSelected:
      "border border-royal-purple text-royal-purple rounded-full bg-transparent font-medium",
    outlineTab:
      "border border-muted-green-overlay text-forest-olive rounded-full bg-transparent font-semibold",
  };
  const baseStyle = "rounded-sm px-5 py-3 text-sm cursor-pointer";
  let style = variantStyle[variant];

  return (
    <button className={cn(baseStyle, style, className)} {...props}>
      {children}
    </button>
  );
};

export default Button;
