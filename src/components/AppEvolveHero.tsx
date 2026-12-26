import { useEffect, useRef, useState } from "react";
import type { AppDemo } from "@/data/appDemo";

const VERSION_MS = 400;
const HOLD_TODAY_MS = 1600;
const HOLD_TAB_MS = 2300;

const PILL =
  "inline-flex items-center min-h-[46px] rounded-full px-5 text-[14px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#00c5ad]";

interface Props {
  demo: AppDemo;
  device: "tablet" | "phone";
  reduceMotion: boolean;
  onSeeStory: () => void;
}

/** One device: the app's versions flip past to today's, then a tap dot walks through its tabs. */
const AppEvolveHero = ({ demo, device, reduceMotion, onSeeStory }: Props) => {
  const { versions, tabs } = demo;
  const [ready, setReady] = useState(false);
  const [version, setVersion] = useState(reduceMotion ? versions.length - 1 : 0);
  // null while the versions are still flipping past
  const [tab, setTab] = useState<number | null>(reduceMotion ? 0 : null);
  const [lastTab, setLastTab] = useState<number | null>(null);
  const [tap, setTap] = useState<"hidden" | "moving" | "pressing">("hidden");
  const [paused, setPaused] = useState(reduceMotion);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const deviceRef = useRef<HTMLDivElement>(null);

  const running = ready && !paused && inView && pageVisible;

  // Wait for the version images so none flips in blank, but never hold the page up for long.
  useEffect(() => {
    let live = true;
    const start = () => live && setReady(true);
    const images = [...(deviceRef.current?.querySelectorAll<HTMLImageElement>("[data-version]") ?? [])];
    Promise.all(images.map((img) => img.decode?.().catch(() => undefined))).then(start);
    const limit = setTimeout(start, 2500);
    return () => {
      live = false;
      clearTimeout(limit);
    };
  }, []);

  // Rest while the device is off screen or the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined" && deviceRef.current) {
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
      observer.observe(deviceRef.current);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!running || tab !== null) return;
    const isToday = version === versions.length - 1;
    const timer = setTimeout(
      () => (isToday ? setTab(0) : setVersion(version + 1)),
      isToday ? HOLD_TODAY_MS : VERSION_MS,
    );
    return () => clearTimeout(timer);
  }, [running, tab, version, versions.length]);

  useEffect(() => {
    if (!running || tab === null) return;
    const timers = [
      setTimeout(() => setTap("moving"), HOLD_TAB_MS),
      setTimeout(() => setTap("pressing"), HOLD_TAB_MS + 820),
      setTimeout(() => {
        setLastTab(tab);
        setTab((tab + 1) % tabs.length);
      }, HOLD_TAB_MS + 1000),
    ];
    return () => {
      timers.forEach(clearTimeout);
      setTap("hidden");
    };
  }, [running, tab, tabs.length]);

  // The dot waits over the next button, so it always glides in from the last one it pressed.
  const [tapX, tapY] = tap === "hidden" ? tabs[tab ?? 0].tap : tabs[((tab ?? 0) + 1) % tabs.length].tap;
  const label = tab === null ? versions[version].label : tabs[tab].name;
  const isNow = tab !== null || version === versions.length - 1;

  return (
    <div className="evolve-hero relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-[#00c5ad] text-[#04241f] px-[18px] pt-[84px] pb-8">
      <h2 className="evolve-headline font-display uppercase text-center">From idea to Google Play in about two months</h2>

      <div
        ref={deviceRef}
        role="img"
        aria-label="The Laundrae app, from its first version to today's screens"
        className={`evolve-device evolve-${device} ${ready && !reduceMotion ? "evolve-rise" : ""}`}
        style={{ animationPlayState: tab === null && !running ? "paused" : "running" }}
      >
        <div className={`evolve-label font-display uppercase ${isNow ? "bg-white text-[#04241f]" : "bg-[#04241f] text-white"}`}>
          {label}
        </div>
        <div className="evolve-screen">
          {versions.map((v, i) => (
            <img
              key={v.label}
              data-version
              src={v.src}
              alt=""
              className={`evolve-version ${i > version ? "invisible" : i > 0 && !reduceMotion ? "evolve-drop" : ""}`}
            />
          ))}
          {tabs.map((t, i) => (
            <div
              key={t.name}
              className={`evolve-tab ${i === tab ? "is-on" : i === lastTab ? "is-last" : ""} ${t.popup ? "is-popup" : ""}`}
            >
              {/* On the tablet the side menu fades in place while only the page beside it slides. */}
              {device === "tablet" && <img src={t.src} alt="" className="evolve-menu" />}
              <img src={t.src} alt="" className="evolve-page" />
            </div>
          ))}
          <span className={`evolve-tap is-${tap}`} style={{ left: `${tapX}%`, top: `${tapY}%` }} />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2.5">
        <button type="button" onClick={onSeeStory} className={`${PILL} bg-[#04241f] text-white`}>
          See how I got here
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className={`${PILL} min-w-[92px] justify-center border-2 border-[#04241f]`}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
};

export default AppEvolveHero;
