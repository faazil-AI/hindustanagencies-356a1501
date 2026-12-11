import { useEffect, useState } from "react";

/** Tries each logo slot in order; falls back to the brand name in its colour. */
export function Logo({ slots, name, color, className = "h-10" }: { slots: string[]; name: string; color: string; className?: string }) {
  const [i, setI] = useState(0);
  if (i >= slots.length)
    return <span className="font-display text-2xl font-extrabold tracking-tight" style={{ color }}>{name}</span>;
  return (
    <img key={slots[i]} src={`/images/logos/${slots[i]}.png`} alt={`${name} logo`} className={`${className} w-auto object-contain`} onError={() => setI(i + 1)} />
  );
}

/** Wide banner that keeps the photo's own shape (2.2:1–4:1), never crops, blurred fill. */
export function Banner({ src, alt }: { src: string; alt: string }) {
  const [ratio, setRatio] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setRatio(null); setFailed(false);
    const img = new Image();
    img.onload = () => setRatio(img.naturalWidth / img.naturalHeight);
    img.onerror = () => setFailed(true);
    img.src = src;
  }, [src]);
  const r = ratio ? Math.min(4, Math.max(2.2, ratio)) : 3;
  return (
    <div className="relative my-5 w-full overflow-hidden rounded-xl border border-border bg-placeholder" style={{ aspectRatio: r, maxHeight: 420 }}>
      {ratio && !failed && (
        <>
          <img src={src} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-70 blur-2xl" />
          <img src={src} alt={alt} className="relative mx-auto size-full object-contain" />
        </>
      )}
    </div>
  );
}
