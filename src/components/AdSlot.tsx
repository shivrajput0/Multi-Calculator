import { cn } from "@/lib/utils";

interface AdSlotProps {
  slot: "header" | "sidebar" | "in-content" | "footer";
  className?: string;
}

/**
 * Ad placeholder. Replace inner markup with Google AdSense <ins> tags
 * when your account is approved. The wrapper handles responsive sizing.
 */
export function AdSlot({ slot, className }: AdSlotProps) {
  const heights: Record<AdSlotProps["slot"], string> = {
    header: "h-20 md:h-24",
    sidebar: "h-64 md:h-96",
    "in-content": "h-24 md:h-28",
    footer: "h-20 md:h-24",
  };
  return (
    <div
      aria-label="Advertisement"
      role="complementary"
      data-ad-slot={slot}
      className={cn(
        "w-full rounded-xl border border-dashed border-border bg-muted/40 flex items-center justify-center text-xs uppercase tracking-widest text-muted-foreground",
        heights[slot],
        className,
      )}
    >
      Ad · {slot}
    </div>
  );
}
