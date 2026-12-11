import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Phone, Copy, Check, MessageCircle, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/data/catalog";

type Ctx = (product?: string) => void;
const QuoteCtx = createContext<Ctx>(() => {});
export const useQuote = () => useContext(QuoteCtx);

const isPhone = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 768);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);

  const request = useCallback<Ctx>((p) => {
    if (isPhone()) { window.location.href = `tel:${PHONE_TEL}`; return; }
    setProduct(p); setCopied(false); setOpen(true);
  }, []);

  const subject = product ?? "your products";
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello, I would like a quote for: ${subject}`)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(`Quote request: ${subject}`)}`;

  return (
    <QuoteCtx.Provider value={request}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Call for a quote</DialogTitle>
            <DialogDescription>{product ? <>For: <span className="font-medium text-foreground">{product}</span></> : "Call us for stock and quotes."}</DialogDescription>
          </DialogHeader>
          <a href={`tel:${PHONE_TEL}`} className="block text-center font-display text-4xl font-bold tracking-tight text-primary">{PHONE_DISPLAY}</a>
          <div className="grid gap-2">
            <Button variant="outline" onClick={() => { navigator.clipboard?.writeText(PHONE_DISPLAY); setCopied(true); }}>
              {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy number"}
            </Button>
            <Button variant="outline" asChild><a href={wa} target="_blank" rel="noreferrer"><MessageCircle /> Message on WhatsApp</a></Button>
            <Button variant="outline" asChild><a href={mail}><Mail /> Send an email</a></Button>
          </div>
          <DialogFooter><Button onClick={() => setOpen(false)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </QuoteCtx.Provider>
  );
}

export function QuotePill({ product }: { product: string }) {
  const q = useQuote();
  return (
    <button onClick={() => q(product)} className="shrink-0 rounded-full border border-accent px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground">
      Call for quote
    </button>
  );
}

export function CallButton() {
  const q = useQuote();
  return (
    <button onClick={() => q()} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5">
      <Phone className="size-4" /> <span>Call <span className="hidden sm:inline">{PHONE_DISPLAY}</span></span>
    </button>
  );
}

export function FloatingQuote() {
  const q = useQuote();
  return (
    <button onClick={() => q()} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5">
      <Phone className="size-4" /> Call for quote
    </button>
  );
}
