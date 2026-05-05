import { Phone, MessageSquare } from "lucide-react";
import { business } from "@/lib/business";

export function MobileCallBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex items-stretch border-t border-border bg-white/95 backdrop-blur-lg shadow-lift lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={business.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 bg-accent px-4 py-3.5 text-sm font-semibold text-white tabular"
      >
        <Phone className="h-4 w-4" aria-hidden />
        Call {business.phone}
      </a>
      <a
        href="/contact"
        className="flex w-1/3 items-center justify-center gap-2 border-l border-border bg-white px-4 py-3.5 text-sm font-semibold text-primary"
      >
        <MessageSquare className="h-4 w-4" aria-hidden />
        Quote
      </a>
    </div>
  );
}
