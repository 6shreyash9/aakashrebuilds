"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { parts } from "@/lib/book";
import { Leaf, Ribbon } from "./leaf";
import "./reader.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
function div(name: string, parent: HTMLElement) {
  const el = document.createElement("div");
  el.className = name;
  parent.appendChild(el);
  return el;
}
// Only the two cropped faces clip their content. Clipping the hinge chain flattens the sheet.
function sheet(
  root: HTMLElement,
  front: HTMLElement,
  back: HTMLElement,
  count: number,
) {
  const joints: HTMLElement[] = [];
  const lights: HTMLElement[] = [];
  const stamps: HTMLElement[] = [];
  let parent = root;
  for (let j = 0; j < count; j++) {
    const joint = div("joint", parent);
    joints.push(joint);
    for (const reversed of [false, true]) {
      const clip = div(reversed ? "slice reverse" : "slice", joint);
      const page = (reversed ? back : front).cloneNode(true) as HTMLElement;
      page.style.display = "flex";
      const index = reversed ? count - 1 - j : j;
      page.style.left = `calc(-1 * var(--w) * ${index} / ${count})`;
      clip.appendChild(page);
      if (reversed && count === 14) {
        const title = page.querySelector<HTMLElement>(".title");
        if (title) stamps.push(title);
      }
      lights.push(div("shade", clip));
    }
    parent = joint;
  }
  return (p: number) => {
    const arc = Math.sin(Math.PI * p);
    const bend = 40 * arc;
    const stamp = clamp((p - 0.51) / 0.36);
    stamps.forEach((title) => {
      title.style.opacity = String(stamp);
      title.style.transform = `scale(${1 + 0.08 * (1 - stamp)})`;
    });
    const start = -180 * p + bend * 0.5;
    const step = -bend / (count - 1);
    joints.forEach((joint, j) => {
      joint.style.transform = `rotateY(${j ? step : start}deg)`;
      const angle = ((start + j * step) * Math.PI) / 180;
      const depth = Math.abs(Math.sin(angle));
      for (const side of [0, 1]) {
        const light = lights[j * 2 + side];
        const tone = Math.cos(
          angle + (side ? Math.PI : 0) + (side ? -0.94 : 0.94),
        );
        const a = arc * (0.04 + depth * 0.1);
        light.style.backgroundColor =
          tone < 0
            ? `rgba(0,0,0,${a * 2.4 * -tone})`
            : `rgba(241,213,173,${a * tone})`;
      }
    });
  };
}

export function pageEngine(stage: HTMLElement, mobile: boolean) {
  const book = stage.querySelector<HTMLElement>(".codex")!;
  const page = Array.from(book.querySelectorAll<HTMLElement>(":scope > .leaf"));
  const paper = book.querySelector<HTMLElement>(".sheet")!;
  const shadow = book.querySelector<HTMLElement>(".cast")!;
  const steps = mobile ? 7 : 3;
  const count = mobile ? 8 : 14;
  book.style.setProperty("--count", String(count));
  let last = -1,
    turn: ReturnType<typeof sheet> | undefined;
  let visible = "";
  function show(...indices: number[]) {
    const key = indices.join();
    if (visible === key) return;
    visible = key;
    page.forEach((leaf, i) => {
      leaf.style.display = indices.includes(i) ? "flex" : "none";
    });
  }
  function reveal(target: HTMLElement, value: number) {
    const bars = target.querySelectorAll<HTMLElement>(".ink");
    bars.forEach((bar, j) => {
      const f = clamp(value * (bars.length * 0.52 + 0.48) - j * 0.52);
      bar.style.transform = `scaleX(${1 - f})`;
    });
    const title = target.querySelector<HTMLElement>(".title");
    if (title) {
      title.style.transform = `scale(${1 + 0.08 * (1 - value)})`;
      title.style.opacity = String(value);
    }
  }
  function draw(value: number) {
    const i = Math.min(steps, Math.floor(value + 0.0001));
    const local = clamp((value - i - 0.09) / 0.81);
    const current = mobile ? i : i * 2 + 1;
    const next = mobile ? i + 1 : i * 2 + 2;
    const below = mobile ? next : next + 1;
    const p = clamp(local / 0.72);
    if (!p || p >= 1 || i === steps) {
      if (turn) {
        paper.replaceChildren();
        turn = undefined;
        last = -1;
      }
      shadow.style.opacity = "0";
      const active = current + (p >= 1 ? (mobile ? 1 : 2) : 0);
      if (mobile) show(active);
      else show(active - 1, active);
      reveal(page[active], p >= 1 ? clamp((local - 0.72) / 0.28) : 1);
      if (!mobile) reveal(page[active - 1], 1);
      return;
    }
    if (last !== i) {
      last = i;
      paper.replaceChildren();
      reveal(page[current], 1);
      reveal(page[next], 1);
      if (!mobile) reveal(page[current - 1], 1);
      turn = sheet(paper, page[current], page[next], count);
      if (mobile) show(below);
      else show(current - 1, below);
    }
    reveal(
      page[below],
      mobile && below % 2 === 0 ? clamp((p - 0.24) / 0.45) : 0,
    );
    turn!(p);
    const arc = Math.sin(p * Math.PI);
    shadow.style.opacity = String(arc * 0.93);
    shadow.style.transform = `scaleX(${(p > 0.5 && !mobile ? -1 : 1) * (0.18 + Math.abs(Math.cos(Math.PI * p)) * 0.86)})`;
  }
  // The cover uses the same hinges and dimensions as the live pages.
  function cover(closing: boolean, progress: number) {
    const back = closing && !mobile;
    const index = back ? -3 : closing ? -4 : -2;
    const p = closing && !back ? 1 - progress : progress;
    const side = back ? "back" : "front";
    const outside = book.querySelector<HTMLElement>(
      '[data-jacket="' + side + '"]',
    )!;
    const base = closing ? (mobile ? 7 : 6) : mobile ? 0 : 1;
    if (last !== index) {
      paper.replaceChildren();
      show(base);
      reveal(page[base], 1);
      if (!back) reveal(page[0], 1);
      if (back) reveal(page[7], 1);
      turn = sheet(
        paper,
        back ? page[7] : outside,
        back ? outside : page[0],
        count,
      );
      last = index;
    }
    if (!closing) {
      reveal(
        page[base],
        mobile ? clamp((p - 0.2) / 0.45) : clamp((progress - 0.75) * 4),
      );
    }
    turn!(p);
    shadow.style.opacity = String(0.85 * Math.sin(Math.PI * p));
    shadow.style.transform =
      "scaleX(" +
      (p > 0.5 && !mobile ? -1 : 1) *
        (0.2 + 0.8 * Math.abs(Math.cos(p * Math.PI))) +
      ")";
  }
  const reset = () => {
    paper.replaceChildren();
    turn = undefined;
    last = -1;
    visible = "";
    page.forEach((p) => p.style.removeProperty("display"));
    shadow.style.opacity = "0";
  };
  return { draw, cover, reset };
}
function bind(stage: HTMLElement, mobile: boolean) {
  const { draw, reset } = pageEngine(stage, mobile);
  const steps = mobile ? 7 : 3;
  const playhead = { v: 0 };
  const tl = gsap.timeline({
    onUpdate: () => draw(playhead.v),
    scrollTrigger: {
      trigger: stage,
      pin: true,
      start: () => `top ${document.querySelector("header")!.offsetHeight}px`,
      end: () => "+=" + steps * Math.max(580, stage.clientHeight * 0.96),
      scrub: 0.18,
      invalidateOnRefresh: true,
      snap: {
        snapTo: "labels",
        inertia: false,
        delay: 0.48,
        duration: { min: 0.18, max: 0.42 },
        ease: "power2.inOut",
      },
    },
  });
  for (let i = 0; i <= steps; i++) {
    const key = mobile ? Math.floor(i / 2) : i;
    tl.addLabel(parts[key].part + (mobile && i % 2 ? " chapters" : ""), i);
    if (i < steps) tl.to(playhead, { v: i + 1, duration: 1, ease: "none" }, i);
  }
  draw(0);
  stage.dataset.ready = "true";
  return () => {
    reset();
    delete stage.dataset.ready;
  };
}
export default function Reader({
  open,
  disabled,
}: {
  open: () => void;
  disabled: boolean;
}) {
  const stage = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();
    mm.add("(max-width: 760px)", () => bind(stage.current!, true));
    mm.add("(min-width: 761px)", () => bind(stage.current!, false));
    return () => mm.revert();
  }, []);
  return (
    <main ref={stage} className="reader">
      <BookBlock open={open} disabled={disabled} />
    </main>
  );
}
export function BookBlock({
  open,
  disabled,
}: {
  open: () => void;
  disabled: boolean;
}) {
  return (
    <div className="codex">
      {parts
        .map((part, i) => <Leaf i={i} key={part.part} verso />)
        .flatMap((left, i) => [
          left,
          <Leaf key={"r" + i} i={i} verso={false} />,
        ])}
      {["front", "back"].map((s) => (
        <div data-jacket={s} key={s} aria-hidden="true">
          <img src={"/" + s + ".webp"} alt="" />
        </div>
      ))}
      <div className="cast" aria-hidden="true" />
      <div className="sheet" aria-hidden="true" />
      <Ribbon open={open} disabled={disabled} />
    </div>
  );
}
