"use client";
import { useEffect, useRef, useState } from "react";
import { parts, policies, thickness, type Stock } from "@/lib/book";
import { Engraving, Rule } from "./art";
import { Leaf, Ribbon } from "./leaf";
import dynamic from "next/dynamic";
// Load layout styles before the lazy readers measure and pin their first frame.
import "lenis/dist/lenis.css";
import "./reader.css";
import "./film.css";
const Film = dynamic(() => import("./film"), {
  ssr: false,
  loading: () => (
    <div className="loading">
      <img width="132" src="/eye.png" alt="The Unsaid" />
    </div>
  ),
});
const Reader = dynamic(() => import("./reader"), { ssr: false });
import { Waitlist, Price, CheckoutConsent } from "./checkout";

const RAZORPAY_PAYMENT_URL = "https://rzp.io/rzp/xlQnobS";
function Gallery({ back = false }: { back?: boolean }) {
  const [side, select] = useState(back ? "Back" : "Front");
  const zoom = useRef<HTMLDialogElement>(null);
  const [large, setLarge] = useState(false);
  const path = "/" + side.toLowerCase();
  return (
    <div className="gallery">
      <button
        className="jacket"
        aria-label={side}
        onClick={() => {
          setLarge(true);
          zoom.current?.showModal();
        }}
      >
        <span
          className={`volume ${side}`}
          style={
            { "--depth": (thickness / 148) * 100 + "%" } as React.CSSProperties
          }
        >
          {side === "Front" && (
            <img className="binding" src="/spine.webp" alt="" />
          )}
          <img
            fetchPriority={back ? "auto" : "high"}
            className="face"
            src={path + ".webp"}
            alt={"The Unsaid by Aakash Dilliwar — " + side}
          />
        </span>
      </button>
      <div className="tabs">
        {["Front", "Spine", "Back"].map((x) => (
          <button key={x} aria-pressed={side === x} onClick={() => select(x)}>
            {x}
          </button>
        ))}
      </div>
      <dialog ref={zoom} className="zoom" onClose={() => setLarge(false)}>
        <button className="close" onClick={() => zoom.current?.close()}>
          Close
        </button>
        {large && (
          <img
            src={path + "-full.jpg"}
            alt={side}
            onClick={(e) => e.currentTarget.classList.toggle("expand")}
          />
        )}
      </dialog>
    </div>
  );
}
export default function Store({
  initial,
  prototypeMode = false,
}: {
  initial: Stock | null;
  prototypeMode?: boolean;
}) {
  const [animated, animate] = useState<boolean | null>(null);
  useEffect(() => {
    if (new URLSearchParams(location.search).get("static") === "1") {
      animate(false);
      return;
    }
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () =>
      animate(
        !mq.matches && !!document.createElement("canvas").getContext("webgl2"),
      );
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, [prototypeMode]);
  const [stock, set] = useState(initial);
  const open = () => {
    window.location.assign(RAZORPAY_PAYMENT_URL);
  };
  async function refresh() {
    try {
      const r = await fetch("/api/inventory", { cache: "no-store" });
      if (r.ok) {
        set(await r.json());
        return;
      }
    } catch {}
    set(null);
  }
  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) void refresh();
    }, 7000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(id);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  const sold = stock?.sold === 100;
  const cta = () => (
    <button className="cta caps" onClick={open} disabled={sold}>
      <span>CLAIM ONE OF THE 100</span>
      <svg
        width="17"
        height="17"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M3 17 17 3M4 3h13v13" />
      </svg>
    </button>
  );
  const lead = (
    <div className="lead">
      <div className="headline">
        <div className="caps kicker">
          RESTRICTED EDITION <em>•</em> 001 TO 100
        </div>
        <h1>
          People Are Open Books. <span>Nobody Ever Taught You</span>{" "}
          <em>How to Read.</em>
        </h1>
      </div>
      <div className="invitation">
        <p>
          Every room has two conversations. <br />
          This manual hands you the second one.
        </p>
        <small>Not recommended for students.</small>
        {cta()}
      </div>
    </div>
  );
  const warning = (
    <>
      <div className="caps">READ BEFORE YOU CONTINUE</div>
      <h2>Students Should Stay Away From This Book.</h2>
      <Rule />
      <p>
        If you still want to believe that charm equals loyalty, close this page
        now.
      </p>
      <p>
        This is not polite self-help. Once you read what sits inside these
        pages, you cannot turn it off.
      </p>
      <p>
        You will catch fake smiles, hidden motives, and quiet traps in real
        time.
      </p>
      <p>
        In careless hands, it ruins peace. In sharp hands, it makes you
        untouchable.
      </p>
      <a href="#spread-1">Scroll to open.</a>
    </>
  );
  const offer = (
    <div className="details">
      <div className="caps kicker">
        FOUNDING EDITION • RELEASING JANUARY 1, 2027
      </div>
      <h2>100 Copies. Never Reprinted Like This.</h2>
      <ul>
        <li>Hand-numbered collector's plate (COPY NO. ___ OF 100)</li>
        <li>Personally signed and issued to your name by Aakash Dilliwar</li>
        <li>
          168-page A5 paperback with 15 behavioral diagrams and interactive
          field logs
        </li>
        <li>Ships across India only</li>
      </ul>
      <Price stock={stock} />
      <CheckoutConsent />
      {cta()}
      <small>Page locks permanently at 0 copies.</small>
    </div>
  );
  const foot = (
    <footer>
      <Rule />
      <p>
        Author: Aakash Dilliwar (
        <a href="https://www.instagram.com/aakashrebuilds/">@aakashrebuilds</a>)
      </p>
      <p>Shipping: India pin codes only. Dispatched in order of claim.</p>
      <p>
        <em>Once you see the second conversation, you can never unsee it.</em>
      </p>
      <nav aria-label="Legal and contact">
        {policies.map(({ slug, label }) => (
          <a key={slug} href={"/" + slug}>
            {label}
          </a>
        ))}
      </nav>
      <p className="credit">
        Developed by <strong>Shreyash</strong> for{" "}
        <strong>Aakashrebuilds</strong>
      </p>
    </footer>
  );
  return (
    <>
      <header className="masthead">
        <a className="wordmark" href="/" aria-label="The Unsaid">
          <img alt="" src="/eye.png" />
          The Unsaid
        </a>
        <div className="edition">
          <span>FIRST PRESSING: 100 COPIES ONLY</span>
          <i />
          <span>INDIA DELIVERY ONLY</span>
        </div>
        <b>Limited Edition</b>
        {animated && !sold && !prototypeMode && (
          <button
            className="menu-toggle"
            type="button"
            aria-label="Jump to a scene"
            aria-haspopup="dialog"
            aria-controls="contents"
          >
            <span />
            <span />
          </button>
        )}
      </header>
      {animated === null && !sold && (
        <div className="boot">
          <img src="/eye.png" alt="The Unsaid" width={132} />
        </div>
      )}
      {animated && !sold && !prototypeMode ? (
        <Film
          lead={lead}
          warning={warning}
          offer={offer}
          foot={foot}
          open={open}
          disabled={sold}
          fallback={() => animate(false)}
        />
      ) : animated && !sold ? (
        <Reader open={open} disabled={sold} />
      ) : (
        <>
          <main>
            {sold ? (
              <section className="scene hero sold">
                <Engraving />
                <div className="pair">
                  <Waitlist />
                  <Gallery />
                </div>
              </section>
            ) : (
              <>
                <section className="scene hero">
                  <Engraving />
                  <div className="pair">
                    {lead}
                    <Gallery />
                  </div>
                  <a
                    className="down"
                    aria-label="Scroll to open."
                    href="#warning"
                  >
                    <svg
                      width="24"
                      height="35"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M12 0v31m-8-8 8 8 8-8" />
                    </svg>
                  </a>
                </section>
                <section id="warning" className="scene warning">
                  <div>
                    <img className="slit" src="/front.webp" alt="" />
                    {warning}
                  </div>
                </section>
                {parts.map((p, i) => (
                  <section
                    key={p.part}
                    id={`spread-${i + 1}`}
                    className="scene spread"
                  >
                    <div className="leaves">
                      <Leaf i={i} verso />
                      <Leaf i={i} verso={false} />
                      <Ribbon open={open} disabled={sold} />
                    </div>
                  </section>
                ))}
                <section className="scene offer">
                  <Engraving />
                  <div className="pair">
                    <Gallery back />
                    {offer}
                  </div>
                </section>
              </>
            )}
          </main>
          {foot}
        </>
      )}
    </>
  );
}
