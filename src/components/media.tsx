import { useEffect, useState } from "react";

type CatalogImageAsset = { url: string };

const catalogImagePointers = import.meta.glob<CatalogImageAsset>(
  "/src/assets/catalog/images/**/*.asset.json",
  { eager: true, import: "default" },
);

const catalogImageUrls: Record<string, string> = {};
for (const [path, asset] of Object.entries(catalogImagePointers)) {
  const marker = "/catalog/images/";
  const markerIndex = path.indexOf(marker);
  if (markerIndex >= 0) {
    catalogImageUrls[path.slice(markerIndex + marker.length)] = asset.url;
  }
}

/** Tries each logo slot in order; falls back to the brand name in its colour. */
export function Logo({ slots, name, color, className = "h-10" }: { slots: string[]; name: string; color: string; className?: string }) {
  const [i, setI] = useState(0);
  const slotIndex = slots.findIndex((slot, index) => index >= i && Boolean(catalogImageUrls[`logos/${slot}.png.asset.json`]));
  const slot = slotIndex >= 0 ? slots[slotIndex] : undefined;
  const src = slot ? catalogImageUrls[`logos/${slot}.png.asset.json`] : undefined;
  if (!slot || !src)
    return <span className="font-display text-2xl font-extrabold tracking-tight" style={{ color }}>{name}</span>;
  return (
    <img key={slot} src={src} alt={`${name} logo`} className={`${className} w-auto object-contain`} onError={() => setI(slotIndex + 1)} />
  );
}

/** Wide banner that keeps the photo's own shape (2.2:1–4:1), never crops, blurred fill. */
export function Banner({ src, alt }: { src: string; alt: string }) {
  const [ratio, setRatio] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const imagePath = src.replace(/^\/images\//, "");
  const imageSrc = catalogImageUrls[`${imagePath}.asset.json`];
  useEffect(() => {
    setRatio(null); setFailed(false);
    if (!imageSrc) {
      setFailed(true);
      return;
    }
    const img = new Image();
    img.onload = () => setRatio(img.naturalWidth / img.naturalHeight);
    img.onerror = () => setFailed(true);
    img.src = imageSrc;
  }, [imageSrc]);
  if (!imageSrc || failed) return null;
  const r = ratio ? Math.min(4, Math.max(2.2, ratio)) : 3;
  return (
    <div className="relative my-5 w-full overflow-hidden rounded-xl border border-border bg-placeholder" style={{ aspectRatio: r, maxHeight: 420 }}>
      {ratio && (
        <>
          <img src={imageSrc} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-70 blur-2xl" />
          <img src={imageSrc} alt={alt} className="relative mx-auto size-full object-contain" />
        </>
      )}
    </div>
  );
}
