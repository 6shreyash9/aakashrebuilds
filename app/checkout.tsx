"use client";
import { useState, type RefObject, type FormEvent } from "react";
import { type Stock, number } from "@/lib/book";
import { Corners } from "./art";
type CheckoutWindow = Window & {
  Razorpay?: new (options: object) => { open(): void };
};
const rupees = (n: number) => "₹" + (n / 100).toLocaleString("en-IN");
export function Price({ stock }: { stock: Stock | null }) {
  if (!stock) return null;
  return (
    <p className="price">
      {rupees(stock.amount)}
      {stock.shipping !== null && (
        <span>
          , shipping{" "}
          {stock.shipping ? "extra " + rupees(stock.shipping) : "included"}
        </span>
      )}
    </p>
  );
}
async function post(action: string, data: object) {
  const r = await fetch("/api/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw Error(String(r.status));
  return r.json();
}
export function Waitlist() {
  const [status, set] = useState("");
  async function join(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await post("waitlist", Object.fromEntries(new FormData(e.currentTarget)));
      set("You’re on the waitlist.");
    } catch {
      set("Please try again.");
    }
  }
  return (
    <form onSubmit={join}>
      <h1>First Pressing Locked.</h1>
      <p>
        All 100 Founding Edition copies have been claimed. Leave your email for
        Edition 2.
      </p>
      <label>
        Email
        <input type="email" name="email" required />
      </label>
      <button className="caps cta">
        <Corners />
        JOIN THE WAITLIST
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
export function CheckoutConsent() {
  return (
    <p className="checkout-consent">
      By completing this order, you agree to our{" "}
      <a href="/terms" target="_blank" rel="noopener noreferrer">
        Terms & Conditions
      </a>
      ,{" "}
      <a href="/shipping" target="_blank" rel="noopener noreferrer">
        Shipping Policy
      </a>
      , and{" "}
      <a href="/refund" target="_blank" rel="noopener noreferrer">
        Refund Policy
      </a>
      .
    </p>
  );
}
export function Checkout({
  dialog,
  stock,
  refresh,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  stock: Stock | null;
  refresh: () => Promise<void>;
}) {
  const [message, set] = useState(""),
    [busy, working] = useState(false),
    [result, finish] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!stock?.ready || stock.shipping === null || busy) return;
    const fields = Object.fromEntries(new FormData(form));
    working(true);
    set("");
    const win = window as CheckoutWindow;
    try {
      if (!win.Razorpay)
        await new Promise<void>((ok, no) => {
          const s = document.createElement("script");
          s.src = "https://checkout.razorpay.com/v1/checkout.js";
          s.onload = () => ok();
          s.onerror = no;
          document.head.appendChild(s);
        });
      if (!win.Razorpay) throw Error();
      const order = await post("order", {
        ...fields,
        total: stock.amount + stock.shipping,
      });
      void refresh();
      const pay = new win.Razorpay({
        key: order.key,
        order_id: order.gateway,
        amount: order.amount,
        currency: "INR",
        name: "The Unsaid",
        description: `Founding Edition · #${number(order.n)}`,
        theme: { color: "#992322" },
        prefill: {
          name: fields.name,
          email: fields.email,
          contact: fields.phone,
        },
        modal: {
          ondismiss: () => {
            working(false);
            set("Payment closed. Unpaid holds expire after 10 minutes.");
            dialog.current?.showModal();
          },
        },
        handler: async (response: object) => {
          try {
            const r = await post("verify", { ...response, id: order.id });
            finish(
              r.n
                ? `Payment confirmed. Copy #${number(r.n)} of 100.`
                : r.action === "refund"
                  ? "No copies remain. Your refund has been requested."
                  : "Payment verification pending. Check your email for confirmation.",
            );
          } catch {
            finish(
              "Payment verification pending. Check your email before paying again.",
            );
          }
          form.reset();
          working(false);
          void refresh();
          dialog.current?.showModal();
        },
      });
      dialog.current?.close();
      pay.open();
    } catch (err) {
      dialog.current?.showModal();
      set(
        err instanceof Error && err.message === "409"
          ? "Availability or price changed. Please check again."
          : "Checkout is unavailable. Please try again later.",
      );
      working(false);
      void refresh();
    }
  }
  return (
    <dialog
      className="checkout"
      ref={dialog}
      onClose={() => {
        set("");
        finish("");
      }}
    >
      <button className="close" onClick={() => dialog.current?.close()}>
        Close
      </button>
      <div className="summary">
        <img src="/press.jpg" width="86" alt="The Unsaid" />
        <div>
          <h2>The Unsaid</h2>
          <Price stock={stock} />
        </div>
      </div>
      {result ? (
        <p role="status">{result}</p>
      ) : (
        <form onSubmit={submit}>
          <label>
            Name to sign it to
            <input
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={90}
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
            />
          </label>
          <label>
            Phone
            <input
              name="phone"
              type="tel"
              pattern="(\+91)?[6-9][0-9]{9}"
              required
              autoComplete="tel"
              title="10-digit Indian mobile number"
            />
          </label>
          <label>
            Address
            <textarea
              name="address"
              required
              minLength={8}
              maxLength={400}
              autoComplete="street-address"
            />
          </label>
          <div className="row">
            <label>
              State
              <input
                name="state"
                required
                minLength={2}
                maxLength={55}
                autoComplete="address-level1"
              />
            </label>
            <label>
              PIN code
              <input
                name="pin"
                inputMode="numeric"
                required
                pattern="[1-9][0-9]{5}"
                maxLength={6}
                autoComplete="postal-code"
              />
            </label>
          </div>
          <CheckoutConsent />
          <button
            className="caps cta"
            disabled={busy || !stock?.ready || !stock.next}
          >
            <Corners />
            CLAIM ONE OF THE 100
          </button>
          <div role="status">
            {message || (!stock?.ready ? "Checkout is unavailable." : "")}
          </div>
        </form>
      )}
    </dialog>
  );
}
