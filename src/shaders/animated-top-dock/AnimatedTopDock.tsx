import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { createTopDockController, type TopDockOptions } from "./topDockController";
import { artistProfile } from "@/data/artistProfile";
import { buildWhatsAppUrl } from "@/lib/utils";

export const ANIMATED_TOP_DOCK_VARIANTS = ["sable", "modern", "retro", "glass"] as const;
export type AnimatedTopDockVariant = (typeof ANIMATED_TOP_DOCK_VARIANTS)[number];

export type AnimatedTopDockProps = {
  variant?: AnimatedTopDockVariant;
  proximity?: number;
  spring?: number;
  damping?: number;
  widthGrowth?: number;
  heightGrowth?: number;
  drop?: number;
  /* retro field */
  pixelSize?: number;
  speed?: number;
  noise?: number;
  levels?: number;
  scanlines?: number;
  /* glass field */
  particles?: number;
  thickness?: number;
  dispersion?: number;
  specular?: number;
  rim?: number;
  drift?: number;
  className?: string;
  /* site header controls */
  showStage?: boolean;
  showCaption?: boolean;
  brand?: ReactNode;
  items?: readonly DockItem[];
  actions?: ReactNode;
};

export const ANIMATED_TOP_DOCK_DEFAULTS = {
  variant: "sable" as AnimatedTopDockVariant,
  proximity: 122,
  spring: 0.19,
  damping: 0.7,
  widthGrowth: 17,
  heightGrowth: 16,
  drop: 3.5,
  pixelSize: 4,
  speed: 1,
  noise: 1,
  levels: 7,
  scanlines: 0.32,
  particles: 22,
  thickness: 0.115,
  dispersion: 0.05,
  specular: 0.85,
  rim: 0.5,
  drift: 1,
} as const;

export type DockItem = { id: string; label: string; href?: string; icon: ReactNode };

const ITEMS: readonly DockItem[] = [
  { id: "system", label: "SYSTEM", icon: <><rect x="2.25" y="2.25" width="4.5" height="4.5" rx=".8" /><rect x="9.25" y="2.25" width="4.5" height="4.5" rx=".8" /><rect x="2.25" y="9.25" width="4.5" height="4.5" rx=".8" /><rect x="9.25" y="9.25" width="4.5" height="4.5" rx=".8" /></> },
  { id: "method", label: "METHOD", icon: <><circle cx="3" cy="8" r="1.5" /><circle cx="12.5" cy="3.5" r="1.5" /><circle cx="12.5" cy="12.5" r="1.5" /><path d="M4.5 7.3 11 4.2M4.5 8.7l6.5 3.1" /></> },
  { id: "work", label: "WORK", icon: <><rect x="2" y="3" width="12" height="10" rx="1.5" /><path d="M2 6h12M5 4.5h.01M7 4.5h.01" /></> },
  { id: "access", label: "ACCESS", icon: <><circle cx="5.2" cy="6.2" r="2.7" /><path d="m7.2 8.2 5.9 5.1M10.2 10.8l1.5-1.5M12 12.4l1.4-1.4" /></> },
  { id: "notes", label: "NOTES", icon: <><path d="M4 2.25h5.4L12 4.85v8.9H4z" /><path d="M9.25 2.25V5h2.7M6 8h4M6 10.5h4" /></> },
];

const MODERN_ITEMS: readonly DockItem[] = [
  { id: "product", label: "Product", icon: <><path d="M8 1.9 14.1 5v6L8 14.1 1.9 11V5z" /><path d="M1.9 5 8 8.1 14.1 5M8 8.1v6" /></> },
  { id: "solutions", label: "Solutions", icon: <><path d="M8 1.9 14.4 5.6 8 9.3 1.6 5.6z" /><path d="m2.6 8 5.4 3.1L13.4 8M2.6 10.7 8 13.8l5.4-3.1" /></> },
  { id: "docs", label: "Docs", icon: <><path d="M3.4 2.4h5.4l3.8 3.8v7.4H3.4z" /><path d="M8.8 2.4v3.8h3.8M5.9 9h4.2M5.9 11.2h3" /></> },
  { id: "pricing", label: "Pricing", icon: <><path d="M8.6 2.2H13v4.4l-6.6 6.6a1.2 1.2 0 0 1-1.7 0L2.2 10.5a1.2 1.2 0 0 1 0-1.7z" /><circle cx="10.6" cy="4.6" r=".9" /></> },
  { id: "changelog", label: "Changelog", icon: <><circle cx="8" cy="8" r="5.9" /><path d="M8 4.6V8l2.4 1.5" /></> },
];

export const MEHENDI_MODERN_ITEMS: readonly DockItem[] = [
  {
    id: "gallery",
    label: "Gallery",
    href: "/#gallery",
    icon: (
      <>
        <rect x="1.75" y="2.25" width="12.5" height="11.5" rx="2" />
        <circle cx="5.25" cy="5.75" r="1.5" />
        <path d="m14 11-4-4-5.5 5.5" />
      </>
    ),
  },
  {
    id: "planner",
    label: "Planner",
    href: "/#customizer",
    icon: (
      <>
        <path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.4 3.4l2.1 2.1M10.5 10.5l2.1 2.1M3.4 12.6l2.1-2.1M10.5 5.5l2.1-2.1" />
      </>
    ),
  },
  {
    id: "packages",
    label: "Packages",
    href: "/#services",
    icon: (
      <>
        <path d="M8 1.9 14.1 5v6L8 14.1 1.9 11V5z" />
        <path d="M1.9 5 8 8.1 14.1 5M8 8.1v6" />
      </>
    ),
  },
  {
    id: "about",
    label: "Organic Henna",
    href: "/#about",
    icon: (
      <>
        <path d="M8 14s-5-2.5-5-7a5 5 0 0 1 10 0c0 4.5-5 7-5 7Z" />
        <path d="M8 7v7" />
      </>
    ),
  },
  {
    id: "care-guide",
    label: "Aftercare",
    href: "/#care-guide",
    icon: (
      <>
        <path d="M8 2.5a5.5 5.5 0 0 0-4 9.3L8 15l4-3.2A5.5 5.5 0 0 0 8 2.5Z" />
        <path d="M6 7.5h4M8 5.5v4" />
      </>
    ),
  },
  {
    id: "faqs",
    label: "FAQs",
    href: "/#faqs",
    icon: (
      <>
        <circle cx="8" cy="8" r="6" />
        <path d="M6.5 6a1.5 1.5 0 1 1 2.5 1.2c-.8.6-1 1-1 1.8M8 11.5h.01" />
      </>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    icon: (
      <>
        <path d="M2.5 3.5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z" />
        <path d="m2 4.5 6 4.5 6-4.5" />
      </>
    ),
  },
];

/* every retro glyph is drawn on a 7x7 lattice of whole units so the icons stay
   on the same pixel grid as the dithered field behind them */
const RETRO_ITEMS: readonly DockItem[] = [
  { id: "system", label: "SYSTEM", icon: <><rect x="1" y="1" width="2" height="2" /><rect x="4" y="1" width="2" height="2" /><rect x="1" y="4" width="2" height="2" /><rect x="4" y="4" width="2" height="2" /></> },
  { id: "files", label: "FILES", icon: <><rect x="1" y="0" width="4" height="1" /><rect x="1" y="1" width="1" height="5" /><rect x="5" y="1" width="1" height="5" /><rect x="1" y="6" width="5" height="1" /><rect x="2" y="2" width="3" height="1" /><rect x="2" y="4" width="3" height="1" /></> },
  { id: "net", label: "NET", icon: <><rect x="3" y="0" width="1" height="7" /><rect x="0" y="3" width="7" height="1" /><rect x="1" y="1" width="1" height="1" /><rect x="5" y="1" width="1" height="1" /><rect x="1" y="5" width="1" height="1" /><rect x="5" y="5" width="1" height="1" /></> },
  { id: "disk", label: "DISK", icon: <><rect x="0" y="1" width="7" height="5" /><rect x="2" y="0" width="3" height="2" /><rect x="1" y="4" width="5" height="1" /></> },
  { id: "help", label: "HELP", icon: <><rect x="2" y="0" width="3" height="1" /><rect x="4" y="1" width="2" height="2" /><rect x="3" y="3" width="2" height="1" /><rect x="3" y="4" width="1" height="1" /><rect x="3" y="6" width="1" height="1" /></> },
];

const GLASS_ITEMS: readonly DockItem[] = [
  { id: "overview", label: "Overview", icon: <><circle cx="8" cy="8" r="5.8" /><path d="M2.4 8c2.4-3.5 9-3.5 11.3 0" /></> },
  { id: "studio", label: "Studio", icon: <><rect x="2.2" y="2.2" width="11.6" height="11.6" rx="3.6" /><circle cx="8" cy="8" r="2.5" /></> },
  { id: "library", label: "Library", icon: <><rect x="2.1" y="2.6" width="3" height="10.8" rx="1" /><rect x="6.4" y="2.6" width="3" height="10.8" rx="1" /><path d="m10.9 3.7 2.9 1-2.4 8.6-2.2-.8" /></> },
  { id: "motion", label: "Motion", icon: <><path d="M1.8 10.6c2.6 0 3-5.2 6.2-5.2s3.6 5.2 6.2 5.2" /><circle cx="8" cy="5.4" r=".9" /></> },
  { id: "labs", label: "Labs", icon: <><path d="M6.4 2.2v4L3 12.1a1.3 1.3 0 0 0 1.1 2h7.8a1.3 1.3 0 0 0 1.1-2L9.6 6.2v-4" /><path d="M5.6 2.2h4.8M4.9 9.6h6.2" /></> },
];

const VARIANT_ITEMS: Record<AnimatedTopDockVariant, readonly DockItem[]> = {
  sable: ITEMS,
  modern: MODERN_ITEMS,
  retro: RETRO_ITEMS,
  glass: GLASS_ITEMS,
};

const BRAND_MARK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="4.5" fill="#E8E8E3" />
    <path d="M6 6h8.6L18 9.35v8.15H9.15L6 14.35V6Z" fill="#111" />
    <path d="M9 9h5.15L15 9.85V15H9.85L9 14.15V9Z" fill="#E8E8E3" />
    <path d="M12 9v6M9 12h6" stroke="#111" strokeWidth=".7" />
  </svg>
);

function useDockController(getOptions: () => TopDockOptions) {
  const rootRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return createTopDockController(root, getOptions);
  }, []);
  return rootRef;
}

type ShaderField = {
  resize: (width: number, height: number) => void;
  render: (now: number) => void;
  setPointer?: (x: number, y: number) => void;
  dispose: () => void;
};

function useShaderField(active: boolean, load: () => Promise<(canvas: HTMLCanvasElement) => ShaderField>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [factory, setFactory] = useState<{ create: (canvas: HTMLCanvasElement) => ShaderField } | null>(null);

  useEffect(() => {
    if (!active) return undefined;
    let cancelled = false;
    load().then((create) => { if (!cancelled) setFactory({ create }); });
    return () => { cancelled = true; };
  }, [active]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!active || !factory || !host || !canvas) return undefined;
    const field = factory.create(canvas);
    let frame = 0;
    let visible = true;
    let bounds = host.getBoundingClientRect();
    const resize = () => {
      bounds = host.getBoundingClientRect();
      field.resize(bounds.width, bounds.height);
    };
    const tick = (now: number) => {
      field.resize(bounds.width, bounds.height);
      field.render(now);
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const onPointerMove = (event: PointerEvent) => {
      field.setPointer?.(
        ((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1,
        -((((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 2) - 1),
      );
    };
    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible && !frame) frame = requestAnimationFrame(tick);
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    resizeObserver.observe(host);
    intersection.observe(host);
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();
    frame = requestAnimationFrame(tick);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      field.dispose();
    };
  }, [active, factory]);

  return { hostRef, canvasRef };
}

export function AnimatedTopDock({ className = "", ...props }: AnimatedTopDockProps) {
  const optionsRef = useRef({ ...ANIMATED_TOP_DOCK_DEFAULTS, ...props });
  optionsRef.current = { ...ANIMATED_TOP_DOCK_DEFAULTS, ...props };
  const variant = optionsRef.current.variant;

  const isHeaderMode = !props.showStage;
  const isModernHeader = variant === "modern" && isHeaderMode;
  const isSableHeader = variant === "sable" && isHeaderMode;
  const rawItems = props.items ?? (isHeaderMode ? MEHENDI_MODERN_ITEMS : (VARIANT_ITEMS[variant] ?? ITEMS));
  const [active, setActive] = useState(rawItems[0]?.id ?? "gallery");
  const [mobileOpen, setMobileOpen] = useState(false);

  const defaultWaUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    "Hi Neha, I visited your website and would like to ask about booking a mehendi appointment for [Occasion] on [Date]."
  );

  const rootRef = useDockController(() => ({
    ...optionsRef.current,
    axis: variant === "glass" ? ("y" as const) : ("x" as const),
    distribute: variant === "retro",
    lockTrack: variant === "modern",
  }));

  const retro = useShaderField(variant === "retro", async () => {
    const { createRetroPixelField } = await import("./retroPixelField");
    return (canvas: HTMLCanvasElement) =>
      createRetroPixelField(canvas, () => ({
        pixelSize: optionsRef.current.pixelSize,
        noise: optionsRef.current.noise,
        levels: optionsRef.current.levels,
        speed: optionsRef.current.speed,
      }));
  });

  const glass = useShaderField(variant === "glass", async () => {
    const { createGlassParticleField } = await import("./glassParticleField");
    return (canvas: HTMLCanvasElement) =>
      createGlassParticleField(canvas, () => ({
        count: optionsRef.current.particles,
        thickness: optionsRef.current.thickness,
        dispersion: optionsRef.current.dispersion,
        specular: optionsRef.current.specular,
        rim: optionsRef.current.rim,
        drift: optionsRef.current.drift,
      }));
  });

  const dockItems = (itemClass: string, iconClass: string, viewBox: string, itemsList: readonly DockItem[]) =>
    itemsList.map((item) => {
      const isAnchor = Boolean(item.href);
      const content = (
        <>
          <span className={iconClass} aria-hidden="true">
            <svg viewBox={viewBox}>{item.icon}</svg>
          </span>
          <span>{item.label}</span>
        </>
      );

      if (isAnchor) {
        return (
          <a
            key={item.id}
            href={item.href}
            className={itemClass}
            data-dock-item
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
          >
            {content}
          </a>
        );
      }

      return (
        <button
          key={item.id}
          className={itemClass}
          data-dock-item
          type="button"
          aria-pressed={active === item.id}
          onClick={() => setActive(item.id)}
        >
          {content}
        </button>
      );
    });

  if (variant === "modern") {
    const modernItems = rawItems;
    const headerClass = isModernHeader ? " atd-modern--header" : "";

    return (
      <div className={`animated-top-dock-component atd-modern${headerClass}${className ? ` ${className}` : ""}`}>
        {!isModernHeader && <div className="atd-modern__aurora" aria-hidden="true" />}
        <header className="atd-modern__bar">
          {props.brand ? (
            props.brand
          ) : isModernHeader ? (
            <Link href="/" className="atd-modern__brand group">
              <span
                className="atd-modern__mark flex items-center justify-center font-serif font-bold text-[#FFFDD0] text-base shadow-md group-hover:scale-105 transition-transform"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#800000",
                  color: "#FFFDD0",
                  boxShadow: "0 2px 8px rgba(128, 0, 0, 0.4)",
                  border: "1.5px solid rgba(255, 253, 208, 0.6)",
                }}
                aria-hidden="true"
              >
                N
              </span>
              <div className="flex flex-col">
                <span className="atd-modern__word font-serif text-sm sm:text-base font-semibold text-[#FFFDD0] tracking-tight group-hover:text-[#FFFDD0]/90 transition-colors">
                  {artistProfile.brandName}
                </span>
                <span className="hidden xl:inline-block text-[10px] tracking-widest uppercase text-[#FFFDD0]/75 font-medium">
                  Bridal Henna • Mumbai
                </span>
              </div>
            </Link>
          ) : (
            <a className="atd-modern__brand" href="#top-dock" onClick={(event) => event.preventDefault()}>
              <span className="atd-modern__mark" aria-hidden="true">{BRAND_MARK}</span>
              <span className="atd-modern__word">Lumina</span>
            </a>
          )}

          <nav
            ref={rootRef}
            className="atd-modern__dock"
            aria-label="Primary"
            data-dock-state="idle"
            data-dock-max="0.00"
          >
            {dockItems("atd-modern__item", "atd-modern__icon", "0 0 16 16", modernItems)}
          </nav>

          {props.actions ? (
            props.actions
          ) : isModernHeader ? (
            <div className="atd-modern__actions">
              <div className="hidden 2xl:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDD0]/10 border border-[#FFFDD0]/20 text-xs font-medium text-[#FFFDD0]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFFDD0] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFFDD0]"></span>
                </span>
                <span>Accepting 2026–2027 Inquiries</span>
              </div>
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atd-modern__cta"
              >
                <span>Book on WhatsApp</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="w-4 h-4 fill-current"
                  style={{ width: "16px", height: "16px" }}
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </a>
              {/* Mobile hamburger menu toggle */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-full text-[#FFFDD0] hover:bg-[#FFFDD0]/15 transition-colors ml-1 focus:outline-none"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          ) : (
            <div className="atd-modern__actions">
              <button className="atd-modern__ghost" type="button">Sign in</button>
              <button className="atd-modern__cta" type="button">
                <span>Start building</span>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8h9.1M8.6 4.3 12.4 8l-3.8 3.7" /></svg>
              </button>
            </div>
          )}
        </header>

        {/* Mobile slide-down drawer */}
        {isModernHeader && mobileOpen && (
          <div className="lg:hidden mt-3 max-w-md mx-auto rounded-2xl bg-[#800000]/98 backdrop-blur-2xl border-2 border-[#FFFDD0]/40 p-4 shadow-2xl space-y-2 animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-1">
              {modernItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href || `#${item.id}`}
                  onClick={() => {
                    setActive(item.id);
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#FFFDD0] hover:bg-[#FFFDD0]/15 transition-colors"
                >
                  <span className="w-4 h-4 opacity-75">
                    <svg viewBox="0 0 16 16" className="w-4 h-4 fill-none stroke-current" strokeWidth={1.25}>
                      {item.icon}
                    </svg>
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-[#FFFDD0]/25 space-y-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFDD0]/10 text-xs text-[#FFFDD0] font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFFDD0] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFFDD0]"></span>
                </span>
                <span>Accepting 2026–2027 Inquiries</span>
              </div>
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#FFFDD0] hover:bg-[#FFFDD0]/90 text-[#800000] font-semibold text-sm shadow-md transition-all border border-[#FFFDD0]"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {props.showStage && (
          <div className="atd-modern__stage" aria-hidden="true">
            <p className="atd-modern__eyebrow">Interface systems</p>
            <p className="atd-modern__headline">Everything above the fold</p>
          </div>
        )}
        {props.showCaption && (
          <p className="animated-top-dock-component__caption">LOGO LEFT · DOCK CENTRE · ACTION RIGHT</p>
        )}
      </div>
    );
  }

  if (variant === "retro") {
    return (
      <div
        ref={retro.hostRef}
        className={`animated-top-dock-component atd-retro${className ? ` ${className}` : ""}`}
        style={{ "--atd-retro-scan": optionsRef.current.scanlines } as React.CSSProperties}
      >
        <canvas ref={retro.canvasRef} className="atd-retro__field" aria-hidden="true" />
        <div className="atd-retro__vignette" aria-hidden="true" />
        <header className="atd-retro__bar">
          <div className="atd-retro__brand">
            <span className="atd-retro__badge" aria-hidden="true">
              <svg viewBox="0 0 7 7"><rect x="0" y="2" width="7" height="3" /><rect x="2" y="0" width="3" height="7" /></svg>
            </span>
            SABLE//OS
          </div>
          <nav ref={rootRef} className="atd-retro__dock" aria-label="Primary" data-dock-state="idle" data-dock-max="0.00">
            {dockItems("atd-retro__item", "atd-retro__icon", "0 0 7 7", rawItems)}
          </nav>
          <button className="atd-retro__cta" type="button">
            <span aria-hidden="true">▶</span>
            RUN
          </button>
        </header>
        <p className="atd-retro__readout">
          <span>MEM 640K</span>
          <span>DITHER 8×8</span>
          <span>PAL 8</span>
        </p>
        <p className="animated-top-dock-component__caption">FITTED STRIP · ORDERED DITHER</p>
      </div>
    );
  }

  if (variant === "glass") {
    return (
      <div ref={glass.hostRef} className={`animated-top-dock-component atd-glass${className ? ` ${className}` : ""}`} data-dock-frame>
        <canvas ref={glass.canvasRef} className="atd-glass__field" aria-hidden="true" />
        <header className="atd-glass__rail">
          <a className="atd-glass__brand" href="#top-dock" onClick={(event) => event.preventDefault()}>
            <span className="atd-glass__mark" aria-hidden="true">{BRAND_MARK}</span>
            <span className="atd-glass__word">Aperture</span>
          </a>
          <span className="atd-glass__hairline" aria-hidden="true" />
          <nav ref={rootRef} className="atd-glass__dock" aria-label="Primary" data-dock-state="idle" data-dock-max="0.00">
            {dockItems("atd-glass__item", "atd-glass__icon", "0 0 16 16", rawItems)}
          </nav>
          <span className="atd-glass__hairline" aria-hidden="true" />
          <button className="atd-glass__cta" type="button">
            Get the app
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.4 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" /></svg>
          </button>
        </header>
        <p className="animated-top-dock-component__caption">VERTICAL RAIL · SCREEN-SPACE DISPERSION</p>
      </div>
    );
  }

  if (isSableHeader) {
    const sableItems = rawItems;
    return (
      <div className={`animated-top-dock-component atd-sable atd-sable--header${className ? ` ${className}` : ""}`}>
        <header className="atd-sable__bar">
          {props.brand ? (
            props.brand
          ) : (
            <Link href="/" className="atd-sable__brand group">
              <span
                className="atd-sable__mark flex items-center justify-center font-serif font-bold text-[#FFFDD0] text-base shadow-md group-hover:scale-105 transition-transform"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  backgroundColor: "#800000",
                  color: "#FFFDD0",
                  boxShadow: "0 3px 12px rgba(128, 0, 0, 0.45)",
                  border: "1.5px solid rgba(255, 253, 208, 0.6)",
                }}
                aria-hidden="true"
              >
                N
              </span>
              <div className="flex flex-col">
                <span className="atd-sable__word font-serif text-sm sm:text-base font-semibold text-[#FFFDD0] tracking-tight group-hover:text-[#FFFDD0]/90 transition-colors">
                  {artistProfile.brandName}
                </span>
                <span className="hidden xl:inline-block text-[10px] tracking-widest uppercase text-[#FFFDD0]/75 font-medium">
                  Bridal Henna • Mumbai
                </span>
              </div>
            </Link>
          )}

          <nav
            ref={rootRef}
            className="animated-top-dock__nav atd-sable__dock"
            aria-label="Primary"
            data-dock-state="idle"
            data-dock-max="0.00"
          >
            {dockItems("animated-top-dock__item atd-sable__item", "animated-top-dock__icon atd-sable__icon", "0 0 16 16", sableItems)}
          </nav>

          {props.actions ? (
            props.actions
          ) : (
            <div className="atd-sable__actions">
              <div className="hidden 2xl:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDD0]/10 border border-[#FFFDD0]/20 text-xs font-medium text-[#FFFDD0]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFFDD0] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFFDD0]"></span>
                </span>
                <span>Accepting 2026–2027 Inquiries</span>
              </div>
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atd-sable__cta"
              >
                <span>Book on WhatsApp</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="w-4 h-4 fill-current"
                  style={{ width: "16px", height: "16px" }}
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </a>
              {/* Mobile hamburger menu toggle */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-full text-[#FFFDD0] hover:bg-[#FFFDD0]/15 transition-colors ml-1 focus:outline-none"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          )}
        </header>

        {/* Mobile slide-down drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 max-w-md mx-auto rounded-2xl bg-[#800000]/98 backdrop-blur-2xl border-2 border-[#FFFDD0]/40 p-4 shadow-2xl space-y-2 animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-1">
              {sableItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href || `#${item.id}`}
                  onClick={() => {
                    setActive(item.id);
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#FFFDD0] hover:bg-[#FFFDD0]/15 transition-colors"
                >
                  <span className="w-4 h-4 opacity-75">
                    <svg viewBox="0 0 16 16" className="w-4 h-4 fill-none stroke-current" strokeWidth={1.25}>
                      {item.icon}
                    </svg>
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-[#FFFDD0]/25 space-y-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFDD0]/10 text-xs text-[#FFFDD0] font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFFDD0] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFFDD0]"></span>
                </span>
                <span>Accepting 2026–2027 Inquiries</span>
              </div>
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#FFFDD0] hover:bg-[#FFFDD0]/90 text-[#800000] font-semibold text-sm shadow-md transition-all border border-[#FFFDD0]"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`animated-top-dock-component${className ? ` ${className}` : ""}`}>
      <nav ref={rootRef} className="animated-top-dock__nav" aria-label="Animated top dock" data-dock-state="idle" data-dock-max="0.00">
        <button className="animated-top-dock__item animated-top-dock__logo" data-dock-item type="button" aria-label="Home" onClick={() => setActive("system")}>
          {BRAND_MARK}
        </button>
        {rawItems.map((item) => (
          <button key={item.id} className="animated-top-dock__item animated-top-dock__link" data-dock-item type="button" aria-pressed={active === item.id} onClick={() => setActive(item.id)}>
            <span className="animated-top-dock__icon" aria-hidden="true"><svg viewBox="0 0 16 16">{item.icon}</svg></span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <p className="animated-top-dock-component__caption">MOVE ACROSS THE DOCK · FOCUS WITH TAB</p>
    </div>
  );
}
