import { cn } from "cn";

const Button = ({
  children,
  variant = "primaryPurple",
  size = "md",
  className,
  ...props
}) => {
  // filled variants carry a border in their own fill colour, so they line up
  // with the 1.5px-bordered outline variants when placed side by side
  const variantStyle = {
    primaryPurple:
      "border-[1.5px] border-royal-purple bg-royal-purple text-white",
    primaryLime:
      "border-[1.5px] border-pale-lime text-forest-green bg-pale-lime font-semibold",
    primaryLight:
      "border-[1.5px] border-warm-white bg-warm-white text-royal-purple font-semibold",
    outlinePurple:
      "border-[1.5px] border-royal-purple text-royal-purple bg-transparent font-semibold",
    outlineLight:
      "border-[1.5px] border-warm-white text-warm-white bg-transparent font-semibold",
    outlineTabSelected:
      "border border-royal-purple text-royal-purple rounded-full bg-transparent font-medium",
    outlineTab:
      "border border-muted-green-overlay text-forest-olive rounded-full bg-transparent font-semibold",
  };
  const sizeStyle = {
    md: "rounded-sm px-5 py-3 text-sm",
    lg: "rounded-[10px] px-8 py-4 text-base font-semibold",
  };
  const baseStyle = "cursor-pointer";

  return (
    <button
      className={cn(baseStyle, sizeStyle[size], variantStyle[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
