"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";
import HomeLink from "@/components/HomeLink";
import LorenzThumb from "@/components/LorenzThumb";
import MoodToggle from "@/components/MoodToggle";
import ProjectMedia, { mediaRatio } from "@/components/ProjectMedia";
import ProjectPanel from "@/components/ProjectPanel";
import { useTempo } from "@/components/motion";
import type { Project } from "@/lib/projects";
import { TITLE } from "@/lib/reml/slides";

/*
  The REML talk, after attractor.world/elor, in three levels. The high level
  view is only the four time periods (Mateo asked for exactly that: the
  periods on top, and each one selectable to go into what belongs to it). A
  period opens its own screen with its projects, and a project opens to fill
  the screen. Esc goes up one level. Where you are lives in the URL hash (#3
  is the third period, #3.2 its second project, no hash is the overview), so
  a reload or a shared link lands in the same place and there is no state to
  keep in step with it.

  Keys: digits open what is numbered on the screen (a period from the
  overview, a project inside a period), left and right step to the
  neighbour at the same level, Esc goes up, f is full screen. Space is left
  alone: the pieces and clips that open here want it.
*/

/* One record on a period's grid: a project of the site, or a record of the talk's own. */
export type Item = {
  key: string;
  title: string;
  subtitle?: string;
  year?: string;
  cover?: string;
  clip?: string;
  /** what opens; without one the record opens on its title alone */
  project?: Project;
  /** a record of the talk's own can play a video instead */
  youtube?: { id: string; start?: number; embed?: boolean };
  /** or any page that plays in a frame */
  embed?: string;
  /** a video file of the talk's own, played with controls */
  video?: string;
};
type Group = { place: string; years: string; about: string; items: Item[] };
type Where = { period: number; project: number }; // 1-based, 0 = not chosen

function parse(hash: string): Where {
  const [a, b] = hash.replace(/^#/, "").split(".");
  const n = (x?: string) => (x && /^\d+$/.test(x) ? Number(x) : 0);
  return { period: n(a), project: n(a) ? n(b) : 0 };
}
/* the string is the snapshot: an object would be a new one every read */
const readHash = () => window.location.hash;
function subscribeHash(l: () => void) {
  window.addEventListener("hashchange", l);
  return () => window.removeEventListener("hashchange", l);
}
/* Replace, not push: "back" should leave the talk, not rewind it. */
function goTo(period: number, project = 0) {
  const hash = period ? `#${period}${project ? `.${project}` : ""}` : "";
  if (hash === window.location.hash) return;
  window.history.replaceState(null, "", hash || window.location.pathname);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}
const two = (n: number) => String(n).padStart(2, "0");
const clock = (s: number) => `${Math.floor(s / 60)}:${two(s % 60)}`;
const within = (n: number, max: number) => Math.min(max, Math.max(1, n));

export default function Talk({ groups }: { groups: Group[] }) {
  const hash = useSyncExternalStore(subscribeHash, readHash, () => "");
  const at = parse(hash);
  const group = at.period <= groups.length ? groups[at.period - 1] : undefined;
  const item = group && at.project <= group.items.length ? group.items[at.project - 1] : undefined;
  const tempo = useTempo();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // a slider or a field inside an open piece keeps its own keys
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select")) return;
      const here = parse(window.location.hash);
      const g = groups[here.period - 1];
      const inProject = !!g && here.project > 0 && here.project <= g.items.length;
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      const digit = /^[1-9]$/.test(e.key) ? Number(e.key) : 0;
      if (e.key === "Escape") goTo(inProject ? here.period : 0);
      else if (e.key === "f") {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen?.();
      } else if (step && inProject) goTo(here.period, within(here.project + step, g.items.length));
      else if (step && g) goTo(within(here.period + step, groups.length));
      else if (digit && !g && digit <= groups.length) goTo(digit);
      else if (digit && g && !inProject && digit <= g.items.length) goTo(here.period, digit);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [groups]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={group ? `${at.period}.${item ? at.project : 0}` : "overview"}
        initial={reduced ? false : { opacity: 0, filter: "blur(3px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={reduced ? undefined : { opacity: 0, filter: "blur(3px)" }}
        transition={{ duration: 0.26 * tempo, ease: [0.22, 1, 0.36, 1] }}
      >
        {group && item ? (
          <Opened item={item} group={group} period={at.period} n={at.project} />
        ) : group ? (
          <Period group={group} period={at.period} />
        ) : (
          <Overview groups={groups} />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/* A thin rule and a quiet line over a block, as on the page this is modelled on. */
function Ruled({ children }: { children: React.ReactNode }) {
  return (
    <p className="label mb-2 before:mb-3 before:block before:h-px before:w-10 before:bg-ink/25 before:content-['']">
      {children}
    </p>
  );
}

/* Up one level, and where we are. */
function Bar({ up, onUp, where }: { up: string; onUp: () => void; where: string }) {
  return (
    <header className="flex items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onUp}
          title={`${up} (esc)`}
          className="label -ml-3 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3 transition-colors hover:bg-soft hover:text-accent"
        >
          <span aria-hidden>←</span> {up}
        </button>
        <span className="label tabular-nums">{where}</span>
      </div>
      <MoodToggle />
    </header>
  );
}

/* The high level view: the four periods and nothing under them. */
function Overview({ groups }: { groups: Group[] }) {
  return (
    // three rows: the bar, the talk, the keys. The bar and the keys are the
    // same height, so the middle row's centre is the screen's centre.
    <div className="grid min-h-[100dvh] grid-rows-[2.5rem_minmax(0,1fr)_2.5rem] gap-6 py-6 sm:py-8">
      <header className="flex items-center justify-between gap-6">
        <HomeLink className="label transition-colors hover:text-accent">mateo larrea ferro</HomeLink>
        <MoodToggle />
      </header>

      <div className="flex flex-col justify-center">
        <h1 className="text-[clamp(2.25rem,4.6vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em]">
          {TITLE.name}
        </h1>
        <p className="mt-3 text-[clamp(1.125rem,2vw,1.375rem)] leading-snug text-faint">{TITLE.line}</p>

        {/* one grid for all four, rows shared (subgrid): years, places and lines sit on common baselines */}
        <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
          {groups.map((g, i) => (
            <li key={g.place} className="row-span-3 grid grid-rows-subgrid gap-y-0">
              <button
                type="button"
                onClick={() => goTo(i + 1)}
                className="group row-span-3 grid cursor-pointer grid-rows-subgrid justify-items-start text-left"
              >
                <span className="label before:mb-3 before:block before:h-px before:w-10 before:bg-ink/25 before:transition-[width,background-color] before:duration-500 before:content-[''] group-hover:before:w-full group-hover:before:bg-accent/60 motion-reduce:before:transition-none">
                  {g.years}
                </span>
                <span className="mt-2 text-[clamp(1.5rem,2.3vw,2.125rem)] font-medium leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent">
                  {g.place}
                </span>
                <span className="mt-2 self-start text-[0.9375rem] leading-snug text-faint">{g.about}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <p className="hidden items-center text-[0.8125rem] text-faint md:flex md:gap-1.5">
        <Key>1</Key> to <Key>{groups.length}</Key> open a period, <Key>esc</Key> comes back, <Key>f</Key> full screen
      </p>
    </div>
  );
}

/*
  One period: what it was, and its projects as a grid of record sleeves, all
  in view at once (Mateo asked for the covers of Satie's browser, flat; a
  list of rows was here first, then a shelf that drifted sideways, which he
  replaced with this grid). Each sleeve is the project's own picture with a
  record showing at its right edge, which slides further out under the
  pointer.

  Up to five sleeves sit in one row under the heading; six to eight make two
  rows beside it (three across for six, four for more). The sleeve's size (--s) is the largest that fits
  both ways: the width there is for that many columns (a sleeve plus the
  record beside it is 1.3 sleeves) and the height there is for the rows with
  their captions.
*/
function Period({ group, period }: { group: Group; period: number }) {
  const n = group.items.length;
  // one row up to five, then always two rows (the sleeve size assumes two)
  const cols = n <= 5 ? Math.max(n, 1) : Math.ceil(n / 2);
  // two rows do not fit under the heading, so from lg the heading moves to their left
  const beside = n > cols;
  const fit = beside
    ? `min(calc((min(100vw, 88rem) - 27rem) / ${cols} / 1.3), calc((100dvh - 9rem) / 2 - 6.5rem))`
    : "min(calc((min(100vw, 88rem) - 5rem) / var(--cols) / 1.3), max(11rem, calc(100dvh - 26.5rem)))";
  const style = { "--n": cols, "--s": `clamp(7.5rem, ${fit}, 18.5rem)` } as React.CSSProperties;

  return (
    <div className="flex min-h-[100dvh] flex-col gap-4 py-6 sm:py-8">
      <Bar up="all periods" onUp={() => goTo(0)} where="" />
      <div
        className={`flex flex-1 flex-col justify-center gap-y-8 py-2 ${
          beside ? "lg:grid lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-center lg:gap-x-8" : ""
        }`}
      >
        <div>
          <Ruled>{group.years}</Ruled>
          <h1 className="text-[clamp(2rem,4.4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.028em]">{group.place}</h1>
          <p className="mt-2 max-w-[48ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-snug text-faint">{group.about}</p>
        </div>

        <ol
          style={style}
          className="grid justify-start gap-y-7 [--cols:2] [grid-template-columns:repeat(var(--cols),calc(var(--s)*1.3))] lg:[--cols:var(--n)]"
        >
          {group.items.map((it, i) => (
            <li key={it.key}>
              <Sleeve item={it} n={i + 1} onOpen={() => goTo(period, i + 1)} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* the record's label takes the three colours of the page, in turn */
const LABELS = ["var(--g1)", "var(--g2)", "var(--g3)"];

function Sleeve({ item, n, onOpen }: { item: Item; n: number; onOpen: () => void }) {
  const reduced = useReducedMotion();
  const { cover: picture, clip } = item;
  return (
    <button type="button" onClick={onOpen} className="group block w-full cursor-pointer text-left">
      <span className="relative block size-[var(--s)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5 motion-reduce:transition-none">
        {/* the record: mostly behind the sleeve, further out when chosen */}
        <span
          aria-hidden
          className="absolute left-[18%] top-[3%] flex size-[94%] items-center justify-center rounded-full shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] transition-transform duration-700 ease-out group-hover:translate-x-[16%] group-focus-visible:translate-x-[16%] motion-reduce:transition-none"
          style={{ background: "repeating-radial-gradient(circle, #0c0c0c 0 2px, #1a1a1a 2px 3px)" }}
        >
          <span
            className="flex size-[34%] items-center justify-center rounded-full"
            style={{ background: LABELS[(n - 1) % LABELS.length] }}
          >
            <span className="size-[9%] rounded-full bg-paper" />
          </span>
        </span>

        <span className="relative block size-full overflow-hidden rounded-lg bg-soft shadow-[0_18px_40px_-20px_rgb(0_0_0/0.55)]">
          {picture ? (
            // eslint-disable-next-line @next/next/no-img-element -- local stills of every size, cropped to a square sleeve
            <img src={picture} alt="" className="absolute inset-0 size-full object-cover" />
          ) : clip ? (
            <video src={clip} muted loop playsInline autoPlay={!reduced} className="absolute inset-0 size-full object-cover" />
          ) : (
            <span className="absolute inset-0 block">
              <LorenzThumb />
            </span>
          )}
        </span>
      </span>

      {/* the words go under the sleeve, not on it: some covers are logos with words of their own */}
      <span className="mt-4 flex w-[var(--s)] items-baseline justify-between gap-3">
        <span className="text-lg font-medium leading-snug tracking-[-0.015em] transition-colors group-hover:text-accent">
          {item.title}
        </span>
        <span className="shrink-0 text-[0.8125rem] text-faint tabular-nums">{two(n)}</span>
      </span>
      <span className="mt-0.5 line-clamp-2 w-[var(--s)] text-sm leading-snug text-faint">{item.subtitle}</span>
    </button>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <kbd className="rounded border border-ink/10 bg-soft px-1.5 py-px font-sans">{children}</kbd>;
}

/*
  One project, filling the screen: the words on the left and its picture, clip
  or running piece on the right, both the site's own (ProjectPanel,
  ProjectMedia). The picture keeps its shape and is as large as the screen
  allows; on a phone it is one column that scrolls.
*/
function Opened({ item, group, period, n }: { item: Item; group: Group; period: number; n: number }) {
  const { project } = item;
  // what plays in a frame, if anything: no autoplay, the talk decides when sound starts
  const frame = item.youtube?.embed
    ? `https://www.youtube-nocookie.com/embed/${item.youtube.id}?rel=0&start=${item.youtube.start ?? 0}`
    : item.embed;
  const media = !!frame || !!item.youtube || !!item.video;
  const ratio = project ? mediaRatio(project.media) : 1;
  return (
    <div className="grid min-h-[100dvh] grid-rows-[auto_minmax(0,1fr)] gap-4 py-6 sm:py-8 lg:h-[100dvh]">
      <Bar
        up={group.place.toLowerCase()}
        onUp={() => goTo(period)}
        where={`${two(n)} / ${two(group.items.length)}`}
      />

      {project ? (
        <div className="grid min-h-0 grid-cols-1 items-center gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="order-2 min-h-0 lg:order-1 lg:max-h-full lg:overflow-y-auto">
            <ProjectPanel key={project.slug} project={project} className="" />
          </div>
          <div className="order-1 lg:order-2">
            <div
              className="relative mx-auto overflow-hidden rounded-3xl bg-soft"
              style={{ aspectRatio: ratio, width: `min(100%, calc((100dvh - 11rem) * ${ratio}))` }}
            >
              <ProjectMedia items={project.media} alt={project.name} />
            </div>
          </div>
        </div>
      ) : (
        // a record of the talk's own: its words, large, and its video if it has one
        <div
          className={`grid min-h-0 grid-cols-1 items-center gap-x-14 gap-y-8 ${
            media ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""
          }`}
        >
          <div className="order-2 lg:order-1">
            <Ruled>
              {group.years} {group.place.toLowerCase()}
            </Ruled>
            <h1
              className={`font-medium leading-[1.06] tracking-[-0.03em] ${
                media ? "text-[clamp(2rem,4vw,3.25rem)]" : "text-[clamp(2.25rem,5.4vw,4.25rem)]"
              }`}
            >
              {item.title}
            </h1>
            {item.subtitle ? (
              <p className="mt-3 text-[clamp(1.125rem,2vw,1.5rem)] leading-snug text-faint">{item.subtitle}</p>
            ) : null}
          </div>
          {media ? (
            <div className="order-1 lg:order-2">
              <div
                className="relative mx-auto aspect-video overflow-hidden rounded-3xl bg-black"
                style={{ width: "min(100%, calc((100dvh - 11rem) * 16 / 9))" }}
              >
                {item.video ? (
                  <video
                    src={item.video}
                    controls
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 size-full"
                  />
                ) : frame ? (
                  <iframe
                    src={frame}
                    title={item.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 size-full border-0"
                  />
                ) : (
                  <a
                    href={`https://www.youtube.com/watch?v=${item.youtube?.id}&t=${item.youtube?.start ?? 0}s`}
                    target="_blank"
                    rel="noreferrer"
                    className="group absolute inset-0 flex items-end"
                  >
                    {item.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element -- the video's own thumbnail, shown whole
                      <img src={item.cover} alt="" className="absolute inset-0 size-full object-cover" />
                    ) : null}
                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="relative m-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black transition-transform group-hover:scale-[1.03] group-active:scale-[0.98]">
                      <span aria-hidden>▶</span> play on YouTube at {clock(item.youtube?.start ?? 0)}
                    </span>
                  </a>
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
