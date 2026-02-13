import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Link from "next/link";

/* ---------------- Variants ---------------- */
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-full font-medium leading-[1.2]",
    "transition-colors duration-500 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none",
    "select-none whitespace-nowrap",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-[#E5383B] text-white cursor-pointer hover:bg-black transition-all duration-200",
        secondary:
          "bg-black !text-white text-secondary-foreground hover:bg-secondary/90 hover:!text-black transition-all duration-200",
        outline:
          "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        ghost: "bg-transparent hover:bg-accent hover:text-accent-foreground",
        link: "bg-transparent p-0 h-auto text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "px-4 py-[10px] text-sm",
        md: "px-6 py-[10px] text-sm",
        lg: "px-8 py-[10px] text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

/* ---------------- Base Props ---------------- */
interface BaseButtonProps extends VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  className?: string;
}

/* When used as a link */
interface LinkProps extends BaseButtonProps {
  href: string;
  target?: string;
  rel?: string;
  download?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/* When used as a button */
interface ButtonProps extends BaseButtonProps {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  form?: string;
  name?: string;
  value?: string;
  autoFocus?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
  tabIndex?: number;
}

type ThemeButtonProps = LinkProps | ButtonProps;

function isLinkProps(p: ThemeButtonProps): p is LinkProps {
  return "href" in p && typeof p.href === "string";
}

/* ---------------- Component ---------------- */
const ThemeButton: React.FC<ThemeButtonProps> = (props) => {
  const { children, className, variant, size, ...rest } = props;

  const classes = cn(buttonVariants({ variant, size }), className);

  if (isLinkProps(props)) {
    const { href, target, rel, download, onClick, ...linkProps } = rest as Omit<
      LinkProps,
      keyof BaseButtonProps
    >;

    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={classes}
        onClick={onClick}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonProps, keyof BaseButtonProps>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
};

export default ThemeButton;
