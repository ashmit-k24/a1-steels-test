import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

interface ProductCardProps extends React.ComponentProps<"div"> {
  asChild?: boolean;
}
function ProductCard({ className, asChild, ...props }: ProductCardProps) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="product-card"
      className={cn(
        "bg-card text-card-foreground group relative flex flex-col gap-4",
        className,
      )}
      {...props}
    />
  );
}

function ProductCardMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-media"
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-muted",
        className,
      )}
      {...props}
    />
  );
}

function ProductCardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-header"
      className={cn(
        "@container/product-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-4 has-data-[slot=product-card-action]:grid-cols-[1fr_auto]",
        className,
      )}
      {...props}
    />
  );
}

function ProductCardTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-title"
      className={cn("line-clamp-2 font-semibold leading-tight", className)}
      {...props}
    />
  );
}

function ProductCardDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function ProductCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-meta"
      className={cn(
        "flex flex-wrap items-center gap-2 text-xs px-4",
        className,
      )}
      {...props}
    />
  );
}

/* -------------- Price / Rating / Badge -------------- */
function ProductCardPrice({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-price"
      className={cn("px-4 text-base font-semibold", className)}
      {...props}
    />
  );
}

function ProductCardRating({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-rating"
      className={cn("flex items-center gap-1 px-4 text-sm", className)}
      {...props}
    />
  );
}

function ProductCardBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-badge"
      className={cn(
        "pointer-events-none absolute left-3 top-3 z-10 rounded-md bg-primary/90 px-2 py-1 text-xs font-medium text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}

/* -------------- Action / Content / Footer -------------- */
function ProductCardAction({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function ProductCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-content"
      className={cn("px-4", className)}
      {...props}
    />
  );
}

function ProductCardFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-footer"
      className={cn(
        "mt-auto flex items-center justify-between gap-2 px-4 pt-4",
        className,
      )}
      {...props}
    />
  );
}

export {
  ProductCard,
  ProductCardMedia,
  ProductCardHeader,
  ProductCardTitle,
  ProductCardDescription,
  ProductCardMeta,
  ProductCardPrice,
  ProductCardRating,
  ProductCardBadge,
  ProductCardAction,
  ProductCardContent,
  ProductCardFooter,
};
