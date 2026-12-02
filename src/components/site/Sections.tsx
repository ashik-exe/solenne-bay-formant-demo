import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Flower2, Sailboat, Sunrise, UtensilsCrossed, Waves } from "lucide-react";
import hero from "@/assets/hero.jpg";
import suite from "@/assets/suite.jpg";
import villa from "@/assets/villa.jpg";
import garden from "@/assets/garden.jpg";
import dining from "@/assets/dining.jpg";
import spa from "@/assets/spa.jpg";

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex rounded-full border border-border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{children}</span>
);

export function Story() {
  const amen = [
    { i: Waves, t: "Private cove" },
    { i: Sunrise, t: "East-facing suites" },
    { i: UtensilsCrossed, t: "Michelin-starred" },
    { i: Flower2, t: "Cliff spa" },
    { i: Sailboat, t: "Riva fleet" },
  ];
  return (
    <section id="story" className="mx-auto grid max-w-7xl gap-10 px-6 py-28 md:grid-cols-[200px_1fr] md:py-40">
      <div className="reveal"><Tag>The House</Tag></div>
      <div>
        <p className="reveal font-display text-[clamp(2rem,4.4vw,4rem)] leading-[1.05] tracking-[-0.01em]">
          Perched on a limestone shelf above Positano, Solenne Bay{" "}
          <img src={hero} alt="" loading="lazy" className="inline-block h-[0.85em] w-[2.1em] rounded-full object-cover align-[-0.08em]" />{" "}
          is a house of light, salt and silence —{" "}
          <span className="text-muted-foreground">for those who travel to feel nothing but the horizon.</span>
        </p>
        <div className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-5">
          {amen.map(({ i: I, t }, k) => (
            <div key={t} className="reveal flex flex-col items-center gap-4 text-center" style={{ transitionDelay: `${k * 80}ms` }}>
              <span className="grid h-20 w-16 place-items-center rounded-full border border-border transition-colors hover:bg-ink hover:text-ink-foreground">
                <I className="h-6 w-6" strokeWidth={1.2} />
              </span>
              <span className="text-sm">{t}</span>
            </div>
          ))}
        </div>
        <div className="reveal mt-20 grid grid-cols-3 gap-6 border-t border-border pt-10">
          {[["24", "suites & villas"], ["68 m", "above the sea"], ["1:3", "guest to staff"]].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-5xl md:text-6xl">{n}</div>
              <div className="mt-2 text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const rooms = [
  { n: "01", name: "Horizon Suite", img: suite, tags: ["Sunrise", "Terrace"], size: "62 m²", price: 980, d: "Wake to the sun lifting over Capri from a linen bed facing open water." },
  { n: "02", name: "Infinity Villa", img: villa, tags: ["Pool", "Butler"], size: "140 m²", price: 2400, d: "Two bedrooms, a private 14-metre pool and a butler who remembers everything." },
  { n: "03", name: "Olive Garden Room", img: garden, tags: ["Garden", "Plunge"], size: "48 m²", price: 760, d: "Tucked among century-old olives with a plunge pool and outdoor shower." },
];

export function Rooms() {
  return (
    <section id="stay" className="mx-auto max-w-7xl px-6 pb-32">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <Tag>Stay</Tag>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none">Rooms with a <em>view</em> of nothing else</h2>
        </div>
        <a href="#" className="group flex items-center gap-3 text-sm">
          View all 24 keys
          <span className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors group-hover:bg-ink group-hover:text-ink-foreground"><ArrowRight className="h-4 w-4" /></span>
        </a>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {rooms.map((r, k) => (
          <article key={r.n} className="reveal group rounded-[1.75rem] border border-border bg-card p-6 transition-shadow hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--ink)_35%,transparent)]" style={{ transitionDelay: `${k * 100}ms` }}>
            <div className="flex items-center justify-between text-xs">
              <span>{r.n}</span>
              <span className="flex gap-1.5">{r.tags.map((t) => <span key={t} className="rounded-full border border-border px-2.5 py-1 text-[10px]">{t}</span>)}</span>
            </div>
            <div className="mx-auto my-8 aspect-[3/4] w-3/4 overflow-hidden rounded-t-full rounded-b-[2.5rem]">
              <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
            </div>
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-3xl">{r.name}</h3>
              <span className="text-xs text-muted-foreground">{r.size}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
              <span>from <strong className="font-medium">€{r.price.toLocaleString("en")}</strong> / night</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Spa() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setP(Math.min(1, Math.max(0, 1 - r.top / window.innerHeight)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section id="spa" ref={ref} className="px-3 sm:px-4">
      <div className="relative mx-auto h-[85vh] min-h-[560px] overflow-hidden text-ink-foreground transition-[border-radius]" style={{ borderRadius: `${(1 - p) * 4 + 2}rem`, maxWidth: `${80 + p * 20}%` }}>
        <img src={spa} alt="Stone hammam pool overlooking the sea" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ transform: `scale(${1.2 - p * 0.15})` }} />
        <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/20 to-transparent" />
        <div className="relative flex h-full max-w-xl flex-col justify-end p-8 md:p-14">
          <span className="text-[11px] uppercase tracking-[0.35em] opacity-80">Thalassa Spa · Carved into rock</span>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95]">Salt, steam & <em>stillness</em></h2>
          <p className="mt-5 max-w-md opacity-85">Six treatment caves, a seawater hammam and rituals built on lemon, sea fennel and Vesuvian clay.</p>
          <a href="#" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink-foreground px-6 py-3 text-sm text-ink">Book a ritual <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}

const menus = [
  { title: "Tavola Solenne", sub: "One Michelin star · Tasting menu", d: "Chef Livia Cerrato cooks the morning catch over olive wood, eight courses from €190." },
  { title: "Il Limoneto", sub: "Terrace · All day", d: "Crudo, hand-rolled scialatielli and spritz beneath a pergola of Sfusato lemons." },
  { title: "La Grotta", sub: "Bar · Sunset to late", d: "A candlelit sea cave pouring Campanian wines and smoked-citrus negronis." },
];

export function Dining() {
  const [i, setI] = useState(0);
  const m = menus[i]!;
  const go = (d: number) => setI((v) => (v + d + menus.length) % menus.length);
  return (
    <section id="dining" className="mx-auto max-w-7xl px-6 py-32 text-center md:py-40">
      <div className="reveal"><Tag>Dining</Tag></div>
      <h2 className="reveal mt-5 font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none">A taste of the <em>coast</em></h2>
      <p className="reveal mx-auto mt-4 max-w-md text-muted-foreground">Three kitchens, one rule — if it didn't come from the bay or the hillside this morning, it isn't served tonight.</p>
      <div className="reveal relative mx-auto mt-16 h-[420px] max-w-md">
        {[-1, 1].map((s) => (
          <div key={s} className="absolute inset-y-6 inset-x-0 flex justify-center">
            <img src={dining} alt="" loading="lazy" className="h-full w-60 rounded-[3rem] object-cover opacity-70 brightness-75" style={{ transform: `translateX(${s * 110}px) rotate(${s * 9}deg)` }} />
          </div>
        ))}
        <div className="absolute inset-0 flex justify-center">
          <img key={i} src={dining} alt="Seasonal seafood crudo with citrus and herbs" loading="lazy" className="animate-fade h-full w-72 rounded-[3rem] object-cover shadow-2xl" />
        </div>
      </div>
      <div className="mt-12 grid items-center gap-6 border-t border-border pt-8 text-left md:grid-cols-[auto_1fr_1fr_auto]">
        <span className="text-xs text-muted-foreground">0{i + 1} / 0{menus.length}</span>
        <div key={m.title} className="animate-fade md:text-center">
          <div className="font-display text-4xl">{m.title}</div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.sub}</div>
        </div>
        <p className="text-sm text-muted-foreground">{m.d}</p>
        <div className="flex gap-2">
          <button aria-label="Previous restaurant" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-border hover:bg-ink hover:text-ink-foreground"><ArrowLeft className="h-4 w-4" /></button>
          <button aria-label="Next restaurant" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-border hover:bg-ink hover:text-ink-foreground"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}

export function Press() {
  const items = ["Condé Nast Traveler — Gold List 2026", "Monocle — Best New Hotel", "Wallpaper* — Design Award", "Travel + Leisure — World's Best", "Financial Times — How To Spend It"];
  return (
    <section className="overflow-hidden border-y border-border py-8" aria-label="Press">
      <div className="animate-marquee flex w-max gap-16 font-display text-3xl italic text-muted-foreground">
        {[...items, ...items].map((t, k) => <span key={k} className="flex items-center gap-16">{t}<span className="text-sky">✦</span></span>)}
      </div>
    </section>
  );
}

export function Experiences() {
  const xs = [
    ["Dawn on the water", "A private Riva Aquarama to Li Galli before the day-boats wake.", "From €650"],
    ["Path of the Gods", "Guided cliff hike from Bomerano, ending with lunch in a farmer's terrace.", "From €180"],
    ["Lemon to limoncello", "Pick Sfusato lemons with our gardener, then bottle your own.", "Complimentary"],
  ];
  return (
    <section id="experiences" className="mx-auto grid max-w-7xl gap-14 px-6 py-32 md:grid-cols-[1fr_1.3fr]">
      <div className="reveal md:sticky md:top-16 md:self-start">
        <Tag>Experiences</Tag>
        <h2 className="mt-5 font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-none">The coast, <em>slowly</em></h2>
        <p className="mt-5 max-w-sm text-muted-foreground">Our concierge designs each day around tide, wind and appetite — never a schedule.</p>
      </div>
      <ul>
        {xs.map(([t, d, p], k) => (
          <li key={t} className="reveal group grid grid-cols-[auto_1fr_auto] items-baseline gap-6 border-t border-border py-9 last:border-b">
            <span className="text-xs text-muted-foreground">0{k + 1}</span>
            <div>
              <h3 className="font-display text-3xl transition-transform group-hover:translate-x-2 md:text-4xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
            <span className="text-sm whitespace-nowrap">{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Testimonial() {
  return (
    <section className="bg-ink px-6 py-32 text-center text-ink-foreground">
      <p className="reveal mx-auto max-w-4xl font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1.1]">
        “The rare hotel that knows when to disappear. We came for four nights and spent most of them simply watching the light change.”
      </p>
      <p className="reveal mt-8 text-sm opacity-70">Margot & Theo Lindqvist · Stockholm · Infinity Villa, September</p>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="journal" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="rounded-[2rem] bg-sand px-6 pt-20 pb-8 md:px-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <h2 className="font-display text-5xl leading-none md:text-6xl">Letters from <em>the bay</em></h2>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex max-w-sm rounded-full border border-border bg-background p-1">
              <input type="email" required placeholder="Your email" aria-label="Email" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-hidden" />
              <button className="rounded-full bg-ink px-5 py-2.5 text-sm text-ink-foreground">Subscribe</button>
            </form>
          </div>
          {[
            ["Visit", ["Via Cristoforo Colombo 188", "84017 Positano SA, Italy", "Open April — November"]],
            ["Contact", ["+39 089 875 0612", "stay@solennebay.it", "Concierge 24 / 7"]],
            ["Follow", ["Instagram", "Journal", "Careers"]],
          ].map(([h, ls]) => (
            <div key={h as string}>
              <div className="mb-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{h}</div>
              {(ls as string[]).map((l) => <div key={l} className="text-sm leading-7">{l}</div>)}
            </div>
          ))}
        </div>
        <div className="mt-20 font-display text-[clamp(5rem,20vw,18rem)] leading-[0.8] tracking-[-0.03em]">Solenne</div>
        <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <span>© 2026 Solenne Bay S.r.l. · A member of Leading Hotels of the World</span>
          <span>Privacy · Terms · Accessibility</span>
        </div>
      </div>
    </footer>
  );
}
