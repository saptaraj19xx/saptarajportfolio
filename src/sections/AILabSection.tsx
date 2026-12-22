import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, Sparkles, X } from "lucide-react";
import { ShootingStars } from "../components/ShootingStars";

type LabCategory = "AI Art" | "AI Video" | "AI Commercials" | "Experiments";
type LabItem = {
  src: string;
  title: string;
  category: LabCategory;
  isVideo: boolean;
};

const assetFiles = import.meta.glob(
  "../assets/ai-lab/**/*.{webp,png,jpg,jpeg,mp4,webm}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const categoryFromPath = (path: string): LabCategory => {
  const folder = path.split("/").slice(-2, -1)[0]?.toLowerCase() ?? "";
  if (folder.includes("commercial")) return "AI Commercials";
  if (folder.includes("video")) return "AI Video";
  if (folder.includes("art")) return "AI Art";
  return "Experiments";
};

const titleFromPath = (path: string) =>
  (path.split("/").pop() ?? "Untitled experiment")
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const ITEMS: LabItem[] = Object.entries(assetFiles)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    src,
    title: titleFromPath(path),
    category: categoryFromPath(path),
    isVideo: /\.(mp4|webm)$/i.test(path),
  }));

const FILTERS = ["All", "AI Art", "AI Video", "AI Commercials", "Experiments"] as const;

function PreviewModal({ item, onClose }: { item: LabItem; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-[#050505]/95 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl items-center justify-center overflow-hidden rounded-[24px] border border-[#D7E2EA]/15 bg-[#101012] p-3 sm:rounded-[34px] sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-white hover:text-black"
        >
          <X size={18} />
        </button>
        {item.isVideo ? (
          <video src={item.src} controls autoPlay playsInline className="max-h-[82vh] w-full rounded-2xl object-contain" />
        ) : (
          <img src={item.src} alt={item.title} className="max-h-[82vh] w-full rounded-2xl object-contain" />
        )}
      </div>
    </motion.div>
  );
}

export function AILabSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<LabItem | null>(null);
  const visibleItems = useMemo(
    () => activeFilter === "All" ? ITEMS : ITEMS.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <section id="ai-lab" className="relative isolate overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-28 md:px-10 md:py-36">
        <ShootingStars className="z-[5]" />
        <div className="relative z-10 mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D7E2EA]/45 sm:text-xs">
                <Sparkles size={14} /> Creative technology / visual experiments
              </p>
              <h2 className="hero-heading font-black uppercase leading-[0.82] tracking-tight" style={{ fontSize: "clamp(3.6rem, 11vw, 140px)" }}>
                AI <span className="text-[#D7E2EA]/45">Lab</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#D7E2EA]/50 sm:text-base">
              A space for exploring ideas with generative tools — from visual concepts and motion tests to campaign-style experiments.
            </p>
          </motion.div>

          <div className="mb-8 flex flex-wrap gap-2 sm:mb-10" aria-label="Filter AI Lab projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-full border px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition sm:px-5 sm:text-[10px] ${activeFilter === filter ? "border-[#D7E2EA] bg-[#D7E2EA] text-[#0C0C0C]" : "border-[#D7E2EA]/20 text-[#D7E2EA]/60 hover:border-[#D7E2EA]/50 hover:text-[#D7E2EA]"}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {visibleItems.length ? (
            <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, index) => (
                <motion.button
                  key={item.src}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
                  onClick={() => setSelected(item)}
                  className="group relative overflow-hidden rounded-[24px] border border-[#D7E2EA]/10 bg-[#111416] text-left transition duration-500 hover:-translate-y-1 hover:border-[#D7E2EA]/30 sm:rounded-[30px]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {item.isVideo ? (
                      <video src={item.src} muted playsInline preload="metadata" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    ) : (
                      <img src={item.src} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70" />
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-black">
                      {item.isVideo ? <Play size={15} fill="currentColor" /> : <ArrowUpRight size={17} />}
                    </span>
                    <span className="absolute bottom-4 left-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/75">{item.category}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-5 py-4">
                    <h3 className="truncate text-sm font-semibold uppercase tracking-wide text-[#D7E2EA]/85 sm:text-base">{item.title}</h3>
                    <span className="shrink-0 text-[9px] uppercase tracking-[0.18em] text-[#D7E2EA]/35">View</span>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#D7E2EA]/20 bg-[#111416]/60 px-6 py-12 text-center sm:rounded-[30px] sm:px-10 sm:py-16">
              <Sparkles className="mx-auto mb-4 text-[#D7E2EA]/45" size={25} />
              <h3 className="mb-2 text-lg font-bold uppercase tracking-wide text-[#D7E2EA]/80">The next experiment is loading</h3>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#D7E2EA]/45">
                This collection is being curated. Add your finished AI visuals or videos to the matching folder in <code className="text-[#D7E2EA]/70">src/assets/ai-lab/</code> and they will appear here automatically.
              </p>
              <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-[#D7E2EA]/30">art / video / commercials / experiments</p>
            </div>
          )}

          <div className="mt-10 flex justify-center sm:mt-14">
            <a href="#about" className="rounded-full border border-[#D7E2EA]/25 px-7 py-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D7E2EA]/75 transition hover:border-[#D7E2EA]/60 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] sm:px-9 sm:py-3.5 sm:text-xs">
              Continue to About Me
            </a>
          </div>
        </div>
      </section>
      <AnimatePresence>{selected ? <PreviewModal item={selected} onClose={() => setSelected(null)} /> : null}</AnimatePresence>
    </>
  );
}
