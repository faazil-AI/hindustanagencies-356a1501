import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { CallButton } from "./quote";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/data/catalog";

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="bg-header text-on-ink">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 py-5">
          <Link to="/" className="leading-tight">
            <div className="font-display text-xl font-bold">Hindustan Agencies</div>
            <div className="text-xs text-on-ink-muted">Guntur, Andhra Pradesh</div>
          </Link>
          <CallButton />
        </div>
        {children}
      </div>
    </header>
  );
}

export function Footer() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Hindustan Agencies Stadium Road Guntur 522003")}`;
  return (
    <footer className="mt-20 bg-primary text-on-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="font-display text-lg font-bold">Hindustan Agencies</div>
          <p className="mt-2 text-sm text-on-ink-muted">Distributors of Finolex, Panasonic, RR Kabel and OCI Cables.</p>
        </div>
        <div>
          <div className="font-display font-semibold">Visit us</div>
          <p className="mt-2 text-sm text-on-ink-muted">Dn.No 18-6-48, Stadium Road, Guntur - 522003, Andhra Pradesh</p>
          <a href={maps} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"><MapPin className="size-4" /> Get directions</a>
        </div>
        <div>
          <div className="font-display font-semibold">Get a quote</div>
          <p className="mt-2 text-sm text-on-ink-muted">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-on-ink">{PHONE_DISPLAY}</a> and{" "}
            <a href={`mailto:${EMAIL}`} className="hover:text-on-ink">{EMAIL}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-on-ink/10 py-4 text-center text-xs text-on-ink-muted">Prices are not listed. Call or email for a quote.</div>
    </footer>
  );
}
