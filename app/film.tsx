"use client";
import {
  Component,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { BookBlock, pageEngine } from "./reader";
import Scene, { motion, type Motion } from "./studio";
import { parts } from "@/lib/book";
import { Preview } from "./preview";

class WebGLBoundary extends Component<{
  fallback: () => void;
  children: ReactNode;
}> {
  componentDidCatch() {
    this.props.fallback();
  }
  render() {
    return this.props.children;
  }
}
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (x: number) => gsap.parseEase("power2.inOut")(clamp(x));
const FOOTER_RETURN_MS = 15_000;
const MOBILE_SCROLL_SENSITIVITY = 0.92;
function compose(stage: HTMLElement, s: Motion, mobile: boolean) {
  const find = (q: string) => stage.querySelector<HTMLElement>(q)!;
  const all = (q: string) => Array.from(stage.querySelectorAll<HTMLElement>(q));
  const lead = find(".lead"),
    warn = find(".caution"),
    pages = find(".reading"),
    deal = find(".deal"),
    foot = find("footer"),
    book = find(".codex");
  const dock = find(".dock"),
    progress = find(".track i");
  const engine = pageEngine(stage, mobile);
  s.mobile = mobile;
  s.end = mobile ? 10 : 6;
  const close = s.end + 1,
    offer = close + 1,
    total = offer + 1;
  const stops = [
    "Restricted edition",
    "Read before you continue",
    "Front",
    ...(mobile
      ? [
          "Part I",
          "Part I chapters",
          "Part II",
          "Part II chapters",
          "Part III",
          "Part III chapters",
          "Part IV",
          "Part IV chapters",
        ]
      : ["Part I", "Part II", "Part III", "Part IV"]),
    mobile ? "Closed book" : "Back",
    "Founding edition",
    "Author",
  ];
  const cue = find(".scroll-cue");
  const contents = find("#contents") as HTMLDialogElement;
  const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle")!;
  const home = document.querySelector<HTMLAnchorElement>(".wordmark")!;
  const options = all(".contents-list button");
  const destinations = [
    0,
    1,
    2,
    ...parts.map((_, i) => 3 + i * (mobile ? 2 : 1)),
    close,
    offer,
    total,
  ];
  const rail = find(".rail");
  const pins = stops.map((name, i) => {
    const b = document.createElement("button");
    b.ariaLabel = name;
    b.dataset.label = name;
    b.onclick = () => go(i);
    rail.append(b);
    return b;
  });
  function measure() {
    const area = stage.getBoundingClientRect(),
      r = dock.getBoundingClientRect();
    s.dock = {
      w: r.width,
      h: r.height,
      x: r.left - area.left + (r.width - area.width) / 2,
      y: area.top - r.top + (area.height - r.height) / 2,
    };
    s.pageWidth = book.offsetWidth / (mobile ? 1 : 2);
  }
  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  resize.observe(dock);
  resize.observe(book);
  const pointer = (e: PointerEvent) => {
    const r = stage.getBoundingClientRect();
    s.px = e.clientX / r.width;
    s.py = 1 - (e.clientY - r.top) / r.height;
  };
  const tap = (e: PointerEvent) => {
    pointer(e);
    s.hitX = s.px;
    s.hitY = s.py;
    s.hitAt = performance.now();
  };
  const leave = () => {
    s.px = 0.5;
    s.py = 0.5;
  };
  stage.addEventListener("pointermove", pointer);
  stage.addEventListener("pointerdown", tap);
  stage.addEventListener("pointerleave", leave);
  const lenis = new Lenis({
    lerp: 0.135,
    smoothWheel: true,
    wheelMultiplier: 1.05,
    prevent: (el) =>
      el.tagName === "DIALOG" || !!document.querySelector("dialog[open]"),
  });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  const playhead = { t: 0 };
  let seen = -1,
    prev = -1;
  const status = (el: HTMLElement, active: boolean) => {
    const style = active ? "visible" : "hidden";
    if (el.style.visibility !== style) {
      el.style.visibility = style;
      el.inert = !active;
    }
  };
  const draw = () => {
    const t = (s.t =
      Math.abs(playhead.t - Math.round(playhead.t)) < 0.001
        ? Math.round(playhead.t)
        : playhead.t);
    const index = Math.round(t);
    if (index !== seen) {
      pins.forEach((el, i) =>
        el.setAttribute("aria-current", String(i === index)),
      );
      const active = destinations.findLastIndex((n) => index >= n);
      options.forEach((el, i) =>
        el.setAttribute("aria-current", String(i === active)),
      );
      seen = index;
      stage.dataset.scene = stops[index];
    }
    progress.style.transform = `scaleX(${t / total})`;
    status(lead, t < 0.52);
    status(cue, t < 0.24);
    status(warn, t > 0.34 && t < 1.62);
    const visible = t > 2 && t < close;
    status(pages, visible);
    status(deal, t > close + 0.24 && t < offer + 0.64);
    status(foot, t > offer + 0.35);
    if (visible) {
      const opening = t < 3,
        closing = t > s.end;
      const p = opening ? t - 2 : closing ? t - s.end : 0;
      if (opening || closing) {
        const q = ramp((p - 0.025) / 0.87);
        engine.cover(closing, closing ? q : clamp((p - 0.025) / 0.82));
        const shift = mobile ? 0 : s.pageWidth * 0.5;
        book.style.transform = `translate3d(${closing ? shift * q : shift * (q - 1)}px,0,0)`;
        book.style.boxShadow = "none";
        book.style.outline = "0";
      } else {
        engine.draw(t - 3);
        book.style.transform = "none";
        book.style.boxShadow = "";
        book.style.outline = "";
      }
    } else if (prev > 2 && prev < close) engine.reset();
    prev = t;
  };
  const title = SplitText.create(find(".lead h1"), {
    type: "chars,words",
    charsClass: "letter",
    wordsClass: "word",
  });
  const alert = SplitText.create(find(".caution h2"), {
    type: "words",
    wordsClass: "warning-word",
  });
  const timeline = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onUpdate: draw,
  });
  timeline.to(playhead, { t: total, duration: total, ease: "none" }, 0);
  stops.forEach((name, i) => timeline.addLabel(name, i));
  timeline
    .to(cue, { opacity: 0, y: 14, duration: 0.2 }, 0.01)
    .to(
      title.chars,
      {
        yPercent: -90,
        rotationX: -88,
        rotationZ: -8,
        opacity: 0,
        stagger: { amount: 0.22, from: "end" },
        duration: 0.27,
      },
      0.02,
    )
    .to(
      all(".lead .kicker,.lead p,.lead small,.lead .cta"),
      { xPercent: -18, opacity: 0, duration: 0.29, stagger: 0.034 },
      0.025,
    )
    .fromTo(
      alert.words,
      { opacity: 0, rotation: 6, yPercent: 68 },
      {
        opacity: 1,
        rotation: 0,
        yPercent: 0,
        duration: 0.29,
        stagger: { amount: 0.19 },
      },
      0.425,
    )
    .fromTo(
      all(".caution .caps,.caution .rule,.caution p,.caution a"),
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 0.31, stagger: 0.037 },
      0.447,
    )
    .to(
      warn,
      { scale: 1.32, rotate: -6, xPercent: -33, opacity: 0, duration: 0.49 },
      1.08,
    )
    .fromTo(
      find(".flying-print"),
      {
        autoAlpha: 0,
        rotationY: -68,
        xPercent: 90,
        yPercent: 58,
        scale: 0.12,
        rotate: 25,
      },
      {
        autoAlpha: 1,
        rotationY: -6,
        xPercent: 0,
        yPercent: 0,
        scale: 1,
        rotate: -9,
        duration: 0.23,
      },
      1.29,
    )
    .to(
      find(".flying-print"),
      {
        autoAlpha: 0,
        xPercent: -92,
        yPercent: -96,
        scale: 2.6,
        rotate: -23,
        duration: 0.28,
      },
      1.52,
    )
    .fromTo(
      find(".reading .ribbon"),
      { yPercent: -118, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.28 },
      2.7,
    )
    .to(
      find(".reading .ribbon"),
      { yPercent: -118, opacity: 0, duration: 0.24 },
      s.end,
    )
    .fromTo(
      find(".details"),
      {
        xPercent: mobile ? 0 : 8,
        yPercent: mobile ? 14 : 5,
        clipPath: "inset(0 0 100% 0)",
      },
      { clipPath: "inset(0 0 0% 0)", xPercent: 0, yPercent: 0, duration: 0.37 },
      close + 0.56,
    )
    .fromTo(
      all(".details li,.details .price,.details .cta,.details small"),
      { opacity: 0, x: 35 },
      { opacity: 1, x: 0, stagger: 0.029, duration: 0.16 },
      close + 0.65,
    )
    .fromTo(
      find(".views"),
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.26 },
      close + 0.71,
    )
    .to(
      all(".details,.views"),
      { opacity: 0, yPercent: -32, duration: 0.38, stagger: 0.04 },
      offer + 0.1,
    )
    .fromTo(
      foot,
      { opacity: 0, yPercent: 33 },
      { opacity: 1, yPercent: 0, duration: 0.5 },
      offer + 0.46,
    );
  const tracker = ScrollTrigger.create({
    trigger: stage,
    animation: timeline,
    pin: true,
    scrub: 0.17,
    start: () => `top ${document.querySelector("header")!.offsetHeight}px`,
    end: () => {
      const distance = Math.max(530, stage.clientHeight * 0.96);
      return (
        "+=" + (total * distance) / (mobile ? MOBILE_SCROLL_SENSITIVITY : 1)
      );
    },
    invalidateOnRefresh: true,
    onRefresh: measure,
  });
  // Use a single scroll owner for snap and programmatic navigation.
  let timer = 0,
    previousScroll = window.scrollY,
    direction = 1;
  function go(i: number) {
    clearTimeout(timer);
    lenis.scrollTo(
      tracker.start + clamp(i / total) * (tracker.end - tracker.start),
      {
        duration: Math.min(1.9, 0.62 + Math.abs(s.t - i) * 0.18),
        force: true,
        easing: gsap.parseEase("power2.inOut"),
      },
    );
  }
  function atFooter() {
    // Allow for a small rebound when the mobile browser toolbar reappears.
    const sceneHeight = (tracker.end - tracker.start) / total;
    return window.scrollY >= tracker.end - sceneHeight * 0.15;
  }
  function scheduleReturn() {
    if (!atFooter()) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (
        atFooter() &&
        !document.hidden &&
        !document.querySelector("dialog[open]") &&
        !foot.contains(document.activeElement)
      )
        go(offer);
    }, FOOTER_RETURN_MS);
  }
  function settle() {
    const diff = window.scrollY - previousScroll;
    if (diff) direction = Math.sign(diff);
    previousScroll = window.scrollY;
    clearTimeout(timer);
    if (atFooter()) {
      scheduleReturn();
      return;
    }
    timer = window.setTimeout(function snap() {
      if (
        document.querySelector("dialog[open]") ||
        Math.abs(s.t - Math.round(s.t)) < 0.015
      )
        return;
      if (lenis.isScrolling) {
        timer = window.setTimeout(snap, 140);
        return;
      }
      const nearest = Math.round(s.t);
      const delta = s.t - nearest;
      // A short wheel notch must still advance the film.
      go(
        Math.abs(delta) > 0.065 && Math.sign(delta) === direction
          ? nearest + direction
          : nearest,
      );
    }, 380);
  }
  window.addEventListener("scroll", settle, { passive: true });
  foot.addEventListener("focusout", scheduleReturn);
  let resumeFrame = 0;
  function resume() {
    if (document.hidden) return;
    cancelAnimationFrame(resumeFrame);
    resumeFrame = requestAnimationFrame(() => {
      resumeFrame = 0;
      if (document.hidden) return;
      lenis.resize();
      lenis.reset();
      gsap.ticker.wake();
      ScrollTrigger.refresh();
      ScrollTrigger.update();
      const current = window.scrollY;
      if (current !== previousScroll)
        direction = Math.sign(current - previousScroll);
      previousScroll = current;
      settle();
    });
  }
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);
  window.addEventListener("focus", resume);
  function showContents() {
    contents.showModal();
    toggle.setAttribute("aria-expanded", "true");
    gsap.fromTo(
      options,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        ease: "power3.out",
        duration: 0.48,
        stagger: 0.036,
        overwrite: true,
      },
    );
  }
  function dismiss() {
    if (contents.open) return;
    gsap.killTweensOf(options);
    toggle.setAttribute("aria-expanded", "false");
    scheduleReturn();
  }
  function closeOutside(e: MouseEvent) {
    if (e.target === contents) contents.close();
  }
  function jumpHome(e: Event) {
    e.preventDefault();
    go(0);
  }
  function openWarning() {
    go(1);
  }
  toggle.addEventListener("click", showContents);
  cue.addEventListener("click", openWarning);
  home.addEventListener("click", jumpHome);
  contents.addEventListener("close", dismiss);
  contents.addEventListener("click", closeOutside);
  options.forEach((el, i) => {
    el.onclick = () => {
      contents.close();
      go(destinations[i]);
    };
  });
  function follow(e: Event) {
    e.preventDefault();
    go(2);
  }
  find(".caution a").addEventListener("click", follow);
  // Intro runs once, without taking scroll ownership away from the master.
  const mask = find(".curtain");
  const intro = gsap
    .timeline({ paused: true })
    .to(
      mask,
      {
        clipPath: "inset(49.9% 0% 49.9% 0%)",
        duration: 0.59,
        ease: "power3.inOut",
      },
      0,
    )
    .set(mask, { display: "none" })
    .to(s, { entry: 1, duration: 1.48, ease: "power3.out" }, 0.08)
    .from(
      find(".lead h1"),
      {
        clipPath: "inset(0 0 100% 0)",
        y: 34,
        duration: 1.04,
        ease: "power4.out",
      },
      0.26,
    )
    .from(
      all(".lead .kicker,.lead p,.lead small,.lead .cta"),
      {
        y: 20,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.55,
        ease: "power2.out",
        immediateRender: false,
      },
      0.36,
    );
  let raf = 0;
  function launch() {
    if (!s.loaded) {
      raf = requestAnimationFrame(launch);
      return;
    }
    stage.dataset.ready = "true";
    intro.play();
  }
  launch();
  draw();
  ScrollTrigger.refresh();
  const magnet = all(".lead .cta,.details .cta");
  function pull(e: PointerEvent) {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget as HTMLElement,
      r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.095,
      y: (e.clientY - r.top - r.height / 2) * 0.2,
      duration: 0.3,
      overwrite: "auto",
    });
  }
  function release(e: PointerEvent) {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      ease: "elastic.out(1,.5)",
      duration: 0.6,
    });
  }
  for (const el of magnet) {
    el.addEventListener("pointermove", pull);
    el.addEventListener("pointerleave", release);
  }
  return () => {
    cancelAnimationFrame(raf);
    cancelAnimationFrame(resumeFrame);
    clearTimeout(timer);
    engine.reset();
    resize.disconnect();
    rail.replaceChildren();
    window.removeEventListener("scroll", settle);
    foot.removeEventListener("focusout", scheduleReturn);
    document.removeEventListener("visibilitychange", resume);
    window.removeEventListener("pageshow", resume);
    window.removeEventListener("focus", resume);
    gsap.ticker.remove(tick);
    lenis.destroy();
    stage.removeEventListener("pointermove", pointer);
    stage.removeEventListener("pointerdown", tap);
    stage.removeEventListener("pointerleave", leave);
    find(".caution a").removeEventListener("click", follow);
    toggle.removeEventListener("click", showContents);
    cue.removeEventListener("click", openWarning);
    home.removeEventListener("click", jumpHome);
    contents.removeEventListener("close", dismiss);
    contents.removeEventListener("click", closeOutside);
    options.forEach((el) => {
      el.onclick = null;
    });
    gsap.killTweensOf(options);
    for (const el of magnet) {
      el.removeEventListener("pointermove", pull);
      el.removeEventListener("pointerleave", release);
    }
    title.revert();
    alert.revert();
    gsap.killTweensOf(s);
  };
}
type Props = {
  lead: ReactNode;
  warning: ReactNode;
  offer: ReactNode;
  foot: ReactNode;
  open: () => void;
  disabled: boolean;
  fallback: () => void;
};
export default function Film({
  lead,
  warning,
  offer,
  foot,
  open,
  disabled,
  fallback,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [s] = useState(motion);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();
    mm.add("(max-width: 760px)", () => compose(ref.current!, s, true));
    mm.add("(min-width: 761px)", () => compose(ref.current!, s, false));
    const id = window.setTimeout(() => {
      if (!s.loaded) fallback();
    }, 18000);
    return () => {
      clearTimeout(id);
      mm.revert();
    };
  }, [s]);
  return (
    <main className="film" ref={ref}>
      <div className="world">
        <WebGLBoundary fallback={fallback}>
          <Scene state={s} fallback={fallback} />
        </WebGLBoundary>
      </div>
      <div className="track" aria-hidden="true">
        <i />
      </div>
      {lead}
      <div className="caution">{warning}</div>
      <div className="flying-print" aria-hidden="true">
        <img alt="" src="/front.webp" />
      </div>
      <div className="reading">
        <BookBlock open={open} disabled={disabled} />
      </div>
      <div className="deal">
        <Preview s={s} />
        {offer}
      </div>
      {foot}
      <button className="scroll-cue">
        Scroll to open.
        <svg
          width="15"
          height="18"
          viewBox="0 0 15 18"
          stroke="currentColor"
          fill="none"
          aria-hidden="true"
        >
          <path d="M7.5 1v15M1 10l6.5 6 6.5-6" />
        </svg>
      </button>
      <div className="rail" role="group" aria-label="Scenes" />
      <dialog
        className="contents"
        id="contents"
        aria-label="Jump to a scene"
        data-lenis-prevent=""
      >
        <div className="contents-panel">
          <div className="contents-top">
            <img src="/eye.png" alt="The Unsaid" />
            <button
              className="close"
              onClick={(e) => e.currentTarget.closest("dialog")?.close()}
            >
              Close
            </button>
          </div>
          <div className="contents-list">
            {[
              "Restricted Edition",
              "Read before you continue",
              "Front cover",
              ...parts.map((part) => part.title),
              "Closed book",
              "Founding Edition",
              "Aakash Dilliwar",
            ].map((item, i) => (
              <button key={item}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3 17 17 3M4 3h13v13" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </dialog>
      <div className="curtain">
        <img src="/eye.png" alt="The Unsaid" />
      </div>
    </main>
  );
}
