import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";

export default function NotFound() {
  return (
    <section className="bg-trust-gradient">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-display-lg font-bold text-primary">
          Page not found.
        </h1>
        <p className="prose-body mt-4 max-w-md">
          The page you&apos;re looking for has moved or doesn&apos;t exist. Need help? Give us a call.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={business.phoneHref} className="btn-primary text-base px-6 py-3.5 tabular">
            <Phone className="h-4 w-4" aria-hidden />
            Call {business.phone}
          </a>
          <Link href="/" className="btn-secondary text-base px-6 py-3.5">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
