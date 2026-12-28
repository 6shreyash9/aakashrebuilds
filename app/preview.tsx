"use client";
import { gsap } from "gsap";
import { useRef, useState } from "react";
import type { Motion } from "./studio";
import { thickness } from "@/lib/book";
const names = ["3D", "Front", "Spine", "Back", "Full wrap"];
const angles = [0.5, 0, Math.PI / 2, Math.PI, 0];
const ratio = thickness / 210;
function Wrap({ index }: { index: number }) {
  const sides =
    index === 4 ? ["back", "spine", "front"] : [names[index].toLowerCase()];
  return (
    <div
      className="print"
      style={{
        aspectRatio: String(
          index === 4 ? 296 / 210 + ratio : index === 2 ? ratio : 148 / 210,
        ),
      }}
    >
      {sides.map((side) => (
        <img
          key={side}
          draggable={false}
          style={{ aspectRatio: String(side === "spine" ? ratio : 148 / 210) }}
          src={"/" + side + "-full.jpg"}
          alt={side}
        />
      ))}
    </div>
  );
}
export function Preview({ s }: { s: Motion }) {
  const [index, select] = useState(3);
  const [large, enlarge] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef({ x: 0, y: 0, last: 0, time: 0, drag: false });
  const holder = useRef<HTMLDivElement>(null);
  const points = useRef(new Map<number, number[]>());
  const matrix = useRef({ x: 0, y: 0, k: 1 });
  function choose(i: number) {
    select(i);
    s.velocity = 0;
    const a =
      angles[i] +
      Math.round((s.angle - angles[i]) / (Math.PI * 2)) * Math.PI * 2;
    gsap.to(s, {
      angle: a,
      tilt: i === 0 ? 1 : 0,
      wrap: i === 4 ? 1 : 0,
      duration: 0.88,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  }
  function zoom() {
    const dot = Math.cos(s.angle);
    enlarge(
      index === 4
        ? 4
        : Math.abs(dot) < 0.43 && Math.sin(s.angle) > 0
          ? 2
          : dot < 0
            ? 3
            : 1,
    );
    modal.current?.showModal();
  }
  function move(k: number, dx = 0, dy = 0, cx = 0, cy = 0) {
    const v = matrix.current;
    k = Math.max(1, Math.min(12, k));
    const factor = k / v.k;
    const el = holder.current!;
    const bound = (d: number, m: number) => Math.min(m, Math.max(-m, d));
    const xx = Math.max(0, (el.offsetWidth * k - innerWidth) / 2 + 24),
      yy = Math.max(0, (el.offsetHeight * k - innerHeight) / 2 + 24);
    v.x = k === 1 ? 0 : bound(cx + (v.x - cx) * factor + dx, xx);
    v.y = k === 1 ? 0 : bound(cy + (v.y - cy) * factor + dy, yy);
    v.k = k;
    el.style.transform = `translate3d(${v.x}px,${v.y}px,0) scale(${k})`;
  }
  function center() {
    const values = Array.from(points.current.values());
    const [x, y] = values[0];
    const [x2, y2] = values[1] ?? values[0];
    return [
      (x + x2 - innerWidth) / 2,
      (y + y2 - innerHeight) / 2,
      Math.hypot(x - x2, y - y2),
    ];
  }
  return (
    <>
      <div className="viewer">
        <button
          className="dock"
          aria-label="Zoom"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            start.current = {
              x: e.clientX,
              y: e.clientY,
              last: e.clientX,
              time: e.timeStamp,
              drag: false,
            };
            s.velocity = 0;
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const d = start.current;
            if (
              !d.drag &&
              Math.abs(e.clientX - d.x) > 6 &&
              Math.abs(e.clientX - d.x) > Math.abs(e.clientY - d.y)
            ) {
              d.drag = true;
              select(0);
              gsap.killTweensOf(s, "angle,wrap,tilt");
              gsap.to(s, { wrap: 0, tilt: 1, duration: 0.28 });
            }
            if (d.drag) {
              const diff = (e.clientX - d.last) * 0.014;
              s.angle += diff;
              s.velocity = Math.min(
                7,
                Math.max(
                  -7,
                  (diff * 1000) / Math.max(12, e.timeStamp - d.time),
                ),
              );
              d.time = e.timeStamp;
              d.last = e.clientX;
            }
          }}
          onPointerUp={(e) => {
            if (e.timeStamp - start.current.time > 100) s.velocity = 0;
          }}
          onClick={(e) => {
            if (!e.detail || !start.current.drag) zoom();
          }}
        />
        <div className="views">
          {names.map((n, i) => (
            <button
              key={n}
              onClick={() => choose(i)}
              aria-pressed={i === index}
            >
              <span>
                {i === 0 ? (
                  <svg
                    viewBox="0 0 32 32"
                    width="27"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M16 2 29 9V23L16 30 3 23V9ZM3 9l13 7 13-7M16 16v14M10 5l12 8" />
                  </svg>
                ) : (
                  (i === 4
                    ? ["back", "spine", "front"]
                    : [n.toLowerCase()]
                  ).map((x) => <img src={"/" + x + ".webp"} key={x} alt="" />)
                )}
              </span>
              {n}
            </button>
          ))}
        </div>
      </div>
      <dialog
        className="magnify"
        ref={modal}
        data-lenis-prevent=""
        onClose={() => {
          points.current.clear();
          matrix.current = { x: 0, y: 0, k: 1 };
          enlarge(0);
        }}
      >
        <button className="close" onClick={() => modal.current?.close()}>
          Close
        </button>
        {large > 0 && (
          <div
            className="lens"
            onWheel={(e) =>
              move(
                matrix.current.k * Math.exp(-e.deltaY * 0.002),
                0,
                0,
                e.clientX - innerWidth / 2,
                e.clientY - innerHeight / 2,
              )
            }
            onDoubleClick={(e) =>
              move(
                matrix.current.k > 1 ? 1 : 3,
                0,
                0,
                e.clientX - innerWidth / 2,
                e.clientY - innerHeight / 2,
              )
            }
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              points.current.set(e.pointerId, [e.clientX, e.clientY]);
            }}
            onPointerMove={(e) => {
              if (!points.current.has(e.pointerId)) return;
              const [x, y, d] = center();
              points.current.set(e.pointerId, [e.clientX, e.clientY]);
              const [u, v, f] = center();
              move(matrix.current.k * (d ? f / d : 1), u - x, v - y, x, y);
            }}
            onLostPointerCapture={(e) => points.current.delete(e.pointerId)}
          >
            <div className="enlarged" ref={holder}>
              <Wrap index={large} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
