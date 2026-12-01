import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export function PaymentTrust({ tone = "light", className }: {
  tone?: "light" | "dark";
  className?: string;
} = {}) {
  const dark = tone === "dark";
  return (
    <div data-payment-trust className={cn(
      "flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl px-4 py-3 text-sm",
      dark ? "border border-white/20 text-on-charcoal" : "border border-primary/10 bg-background text-muted-foreground",
      className,
    )}>
      <Image
        src={dark ? "/images/payments/powered-by-stripe-white.svg" : "/images/payments/powered-by-stripe-black.svg"}
        unoptimized width={150} height={34} alt=""
        className="h-auto w-28 shrink-0 sm:w-32"
      />
      <p className="max-w-full">
        <strong className={dark ? "text-white" : "text-primary"}>Secure payments powered by Stripe.</strong>{" "}
        <span>One-time payment. No subscriptions or automatic renewals.</span>
      </p>
    </div>
  );
}
