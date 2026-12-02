import { useEffect, useRef, useState } from "react";
import { ArrowDown, CalendarDays, Menu, Minus, Plus } from "lucide-react";
import hero from "@/assets/hero.jpg";

const nav = ["Stay", "Dining", "Spa", "Experiences", "Journal"];

function useLocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Rome",
        }).format(new Date()),
      );
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Hero() {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const time = useLocalTime();
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mx = 0, my = 0, raf = 0;
    const apply = () => {
      const y = window.scrollY;
      if (img.current)
        img.current.style.transform = `translate3d(${mx * -14}px, ${y * 0.18 + my * -10}px, 0) scale(${1.08 + y * 0.0002})`;
      if (title.current) {
        title.current.style.transform = `translate3d(${mx * 10}px, ${y * -0.25 + my * 6}px, 0)`;
        title.current.style.opacity = String(Math.max(0, 1 - y / 520));
      }
      raf = 0;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e: PointerEvent) => {
      const r = frame.current?.getBoundingClientRect();
      if (!r) return;
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      queue();
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("pointermove", onMove);
    apply();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const words = [["Where", "the", "cliff"], ["meets", "the", "sea"]];

  return (
    <section className="p-3 sm:p-4">
      <div
        ref={frame}
        className="relative isolate h-[min(100svh-2rem,980px)] min-h-[640px] overflow-hidden rounded-[2rem] bg-sky text-ink-foreground"
      >
        <img
          ref={img}
          src={hero}
          alt="Solenne Bay's cantilevered cliffside villa and infinity pool above the sea at dawn"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover object-[70%_center] will-change-transform"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-ink/60 to-transparent" />

        {/* Nav */}
        <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-5 sm:p-7">
          <a href="#" className="flex items-center gap-2.5" aria-label="Solenne Bay home">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
              <circle cx="16" cy="17" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 21h22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="leading-none">
              <span className="block font-display text-2xl">Solenne</span>
              <span className="block text-[9px] uppercase tracking-[0.35em] opacity-80">Bay · Amalfi</span>
            </span>
          </a>
          <nav className="glass hidden items-center gap-1 rounded-full p-1 lg:flex">
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="rounded-full px-4 py-2 text-[13px] transition-colors hover:bg-ink-foreground hover:text-ink">
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="glass hidden rounded-full px-4 py-2.5 text-[13px] sm:inline-flex">
              Positano · {time || "--:--"} · 24°C
            </span>
            <a href="#book" className="rounded-full bg-ink-foreground px-5 py-2.5 text-[13px] font-medium text-ink transition-transform hover:scale-[1.03]">
              Reserve
            </a>
            <button aria-label="Open menu" className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden">
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Headline */}
        <div ref={title} className="absolute inset-x-0 top-[17%] z-10 px-5 text-center will-change-transform">
          <p className="animate-fade mb-5 text-[11px] uppercase tracking-[0.4em] opacity-90" style={{ animationDelay: "200ms" }}>
            Est. 1962 · Twenty-four keys above the Tyrrhenian
          </p>
          <h1 className="font-display text-[clamp(3.4rem,9.5vw,9.5rem)] leading-[0.88] tracking-[-0.02em] drop-shadow-[0_2px_30px_rgba(0,40,80,0.25)]">
            {words.map((line, li) => (
              <span key={li} className="block">
                {line.map((w, wi) => (
                  <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span
                      className={`animate-rise inline-block px-[0.12em] ${li === 1 && wi === 2 ? "italic" : ""}`}
                      style={{ animationDelay: `${300 + (li * 3 + wi) * 90}ms` }}
                    >
                      {w}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        {/* Bottom-left caption */}
        <div className="animate-fade absolute bottom-7 left-6 z-10 hidden max-w-xs sm:block" style={{ animationDelay: "1100ms" }}>
          <div className="mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em]">
            <span className="h-px w-10 bg-ink-foreground/70" /> N° 01 — 40.62°N 14.48°E
          </div>
          <p className="text-[15px] leading-relaxed opacity-90">
            A modernist hideaway carved into limestone, where every suite opens onto water, wild thyme and the long Amalfi light.
          </p>
        </div>

        {/* Explore */}
        <a href="#story" className="animate-fade absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12px] md:flex" style={{ animationDelay: "1300ms" }}>
          Explore
          <span className="animate-drift grid h-11 w-11 place-items-center rounded-full bg-ink-foreground text-ink">
            <ArrowDown className="h-4 w-4" />
          </span>
        </a>

        {/* Booking widget */}
        <form
          id="book"
          onSubmit={(e) => e.preventDefault()}
          className="glass animate-fade absolute inset-x-4 bottom-4 z-10 rounded-3xl p-4 sm:inset-x-auto sm:bottom-7 sm:right-6 sm:w-[340px]"
          style={{ animationDelay: "1200ms" }}
        >
          <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.25em]">
            <span>Plan your stay</span>
            <CalendarDays className="h-4 w-4" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-ink">
            <label className="rounded-2xl bg-ink-foreground/90 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Arrive</span>
              <input type="date" defaultValue="2027-06-12" className="w-full bg-transparent text-sm outline-hidden" />
            </label>
            <label className="rounded-2xl bg-ink-foreground/90 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Depart</span>
              <input type="date" defaultValue="2027-06-17" className="w-full bg-transparent text-sm outline-hidden" />
            </label>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-2xl bg-ink-foreground/90 px-3 py-2 text-ink">
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Guests</span>
              <span className="text-sm">{guests} adults</span>
            </span>
            <span className="flex gap-1">
              <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-8 w-8 place-items-center rounded-full border border-border"><Minus className="h-3 w-3" /></button>
              <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(6, g + 1))} className="grid h-8 w-8 place-items-center rounded-full border border-border"><Plus className="h-3 w-3" /></button>
            </span>
          </div>
          <button className="mt-3 w-full rounded-2xl bg-ink py-3 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90">
            Check availability · from €980
          </button>
        </form>
      </div>
    </section>
  );
}
