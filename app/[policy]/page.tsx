import { notFound } from "next/navigation";
import { Rule } from "../art";
import { policies } from "@/lib/book";
export const dynamic = "force-dynamic";
export default async function Policy({
  params,
}: {
  params: Promise<{ policy: string }>;
}) {
  const { policy } = await params;
  const current = policies.find(({ slug }) => slug === policy);
  if (!current) notFound();
  const sections: Record<string, React.ReactNode> = {
    privacy: (
      <>
        <p>Effective Date: December 28, 2026</p>
        <p>
          Website:{" "}
          <a href="https://theunsaidbook.in">https://theunsaidbook.in</a>
        </p>
        <p>Operated By: Aakash Dilliwar (@aakashrebuilds)</p>
        <p>
          This Privacy Policy explains how theunsaidbook.in ("we", "us", "our")
          collects, uses, stores, and protects your personal information when
          you visit our website, join our waitlist, or purchase THE UNSAID.
        </p>
        <h2>Information We Collect</h2>
        <p>
          Identity & Contact Details: Full name (including any name provided for
          personal inscription), email address, and mobile number.
        </p>
        <p>
          Shipping Information: Full delivery address, landmark, city, state,
          and Indian PIN code.
        </p>
        <p>
          Payment & Order Metadata: Order ID, payment status, and transaction
          reference ID. We do not collect or store your credit/debit card
          numbers, CVV, UPI PIN, or banking passwords; all payments are
          processed directly through Razorpay, a PCI-DSS compliant third-party
          payment gateway.
        </p>
        <p>
          Technical & Analytics Data: IP address, browser type, device details,
          and basic cookies or tracking pixels (such as Meta Pixel or Google
          Analytics) used to keep the website functional and measure site
          traffic.
        </p>
        <h2>How We Use Your Information</h2>
        <ul>
          <li>
            Process, hand-number, sign, pack, and ship your physical book across
            India.
          </li>
          <li>
            Send order confirmations, invoices, dispatch updates, and courier
            tracking links via email, SMS, or WhatsApp.
          </li>
          <li>
            Provide customer support and process damaged-copy replacements or
            approved refunds.
          </li>
          <li>
            Send release updates or restock alerts only if you explicitly join
            the waitlist or opt in.
          </li>
          <li>
            Meet Indian tax, accounting, and legal compliance obligations.
          </li>
        </ul>
        <h2>Sharing of Information</h2>
        <p>
          We do not sell, rent, or trade your personal data. Information is
          shared strictly on a need-to-know basis with:
        </p>
        <ul>
          <li>
            Payment Gateway (Razorpay) to authorize and settle your payment.
          </li>
          <li>
            Courier & Logistics Partners (such as NimbusPost, Shiprocket,
            Delhivery, or DTDC) to deliver your order and share tracking alerts.
          </li>
          <li>
            Hosting & Email Providers to operate the website and deliver order
            receipts.
          </li>
          <li>
            Legal or Regulatory Authorities only when required under applicable
            Indian law.
          </li>
        </ul>
        <h2>Data Security & Retention</h2>
        <p>
          All pages and checkout flows run over HTTPS/SSL encryption. Order
          records are retained only for as long as needed to fulfill deliveries,
          resolve support claims, and satisfy statutory Indian accounting rules.
        </p>
        <h2>Your Rights</h2>
        <p>
          Under India's Digital Personal Data Protection Act, you may request
          access to your personal data, ask to correct inaccurate shipping or
          contact details prior to dispatch, opt out of promotional messages, or
          request deletion of non-mandatory data by writing to{" "}
          <a href="mailto:levrizz.work@gmail.com">levrizz.work@gmail.com</a>.
        </p>
        <h2>Grievance Officer & Privacy Contact</h2>
        <p>Name: Aakash Dilliwar</p>
        <p>
          Email:{" "}
          <a href="mailto:levrizz.work@gmail.com">levrizz.work@gmail.com</a>
        </p>
        <p>
          Phone / WhatsApp:{" "}
          <a href="https://wa.me/919302522257">+91 9302522257</a>
        </p>
        <p>Address: Azad Chowk, Kasaridih, Durg, Chhattisgarh 491001, India</p>
      </>
    ),
    terms: (
      <>
        <p>Effective Date: December 28, 2026</p>
        <p>
          By accessing theunsaidbook.in or placing an order, you agree to these
          Terms & Conditions.
        </p>
        <h2>Edition & Product Details</h2>
        <p>
          THE UNSAID (First Founding Edition) is a strictly limited 100-copy
          physical paperback pressing releasing on January 1, 2027.
        </p>
        <p>
          Each Founding Edition copy is individually hand-numbered from 1 to 100
          and personally signed by the author.
        </p>
        <p>
          Minor variations in paper grain, ink tone, or handwritten signatures
          and inscriptions are natural features of a hand-signed limited
          pressing and are not considered defects.
        </p>
        <h2>Pricing & Payment</h2>
        <p>
          All prices are listed in Indian Rupees (INR / ₹) and are inclusive of
          applicable taxes unless specified separately at checkout.
        </p>
        <p>
          Full payment is collected upfront via Razorpay using supported online
          payment methods (UPI, debit/credit cards, net banking, and eligible
          wallets). Orders are confirmed only upon payment verification.
        </p>
        <p>
          Once all 100 Founding Edition copies are claimed, the offer closes and
          pricing for any future edition may change without prior notice.
        </p>
        <h2>Accuracy of Buyer Information</h2>
        <p>
          Delivery for the Founding Edition is restricted exclusively to
          serviceable PIN codes within India.
        </p>
        <p>
          You are responsible for entering a complete, accurate address, valid
          PIN code, and reachable phone number. We are not responsible for
          delays, misdeliveries, or return-to-origin (RTO) charges caused by
          incorrect details or missed courier calls.
        </p>
        <h2>Intellectual Property & Anti-Piracy</h2>
        <p>
          All content inside THE UNSAID and on theunsaidbook.in—including text,
          frameworks, diagrams, cover art, and layout—is the exclusive
          copyrighted property of Aakash Dilliwar (@aakashrebuilds).
        </p>
        <p>
          Scanning, photographing, uploading, reselling as a PDF/ebook, or
          redistributing any part of the publication without written permission
          from the author is prohibited under the Indian Copyright Act.
        </p>
        <h2>Informational Disclaimer</h2>
        <p>
          THE UNSAID is published strictly for educational and informational
          purposes. Nothing in the book or on this website constitutes licensed
          psychological, medical, legal, or financial advice.
        </p>
        <p>
          You are solely responsible for how you interpret and apply the
          material in personal, social, or business situations.
        </p>
        <h2>Limitation of Liability & Governing Law</h2>
        <p>
          To the maximum extent permitted by applicable law, our total liability
          for any claim linked to your order is capped at the exact amount you
          paid for that order.
        </p>
        <p>
          These terms are governed by the laws of India, with exclusive
          jurisdiction in the courts of Durg, Chhattisgarh.
        </p>
      </>
    ),
    shipping: (
      <>
        <p>Effective Date: December 28, 2026</p>
        <h2>Delivery Coverage</h2>
        <p>
          We currently ship within India only to serviceable domestic PIN codes
          via domestic courier and logistics partners (such as NimbusPost,
          Shiprocket, Delhivery, or DTDC). International shipping is not
          available for the 100-copy Founding Edition.
        </p>
        <h2>Pre-Order, Dispatch & Delivery Timelines</h2>
        <p>Release Date: January 1, 2027.</p>
        <p>
          Order Processing & Dispatch: Every copy of the Founding Edition is
          individually numbered, signed, and packed by hand. Founding Edition
          pre-order dispatches are scheduled to begin between January 8 and
          January 10, 2027, in the sequence claimed. Any orders placed after
          dispatch begins are typically processed and dispatched within 3 to 5
          business days of confirmation.
        </p>
        <p>Estimated Transit Time After Dispatch:</p>
        <p>Metro & Major Cities: Typically 3 to 6 business days.</p>
        <p>
          Other Serviceable Indian Locations: Typically 6 to 10 business days.
        </p>
        <p>
          Transit windows are estimates and may occasionally shift due to
          weather, public holidays, or courier network disruptions.
        </p>
        <h2>Shipping Fees & Tracking</h2>
        <p>
          Applicable shipping charges (if any) are calculated and displayed
          clearly on the checkout page before you complete payment via Razorpay.
        </p>
        <p>
          Once your parcel is handed to the courier, a live tracking link is
          sent to your registered email and/or SMS/WhatsApp.
        </p>
        <h2>Undelivered Packages (RTO)</h2>
        <p>
          Couriers typically make up to 3 delivery attempts. If a shipment
          returns to us due to an incomplete address, wrong PIN code, refusal to
          accept delivery, or unanswered phone calls, re-dispatch can be
          arranged at the buyer's expense.
        </p>
      </>
    ),
    refund: (
      <>
        <p>Effective Date: December 28, 2026</p>
        <p>
          Because the Founding Edition of THE UNSAID is a strictly limited
          100-copy pressing—hand-numbered and personally signed—please review
          these terms carefully before ordering.
        </p>
        <h2>Cancellations</h2>
        <p>
          You may request an order cancellation within 24 hours of purchase,
          provided the copy has not yet been personally inscribed, packed, or
          dispatched.
        </p>
        <p>
          Email{" "}
          <a href="mailto:levrizz.work@gmail.com">levrizz.work@gmail.com</a>{" "}
          with your Order ID to request cancellation. Approved cancellations are
          refunded in full within 5 to 7 business days.
        </p>
        <p>
          Once a copy is personally inscribed or handed to the courier, the
          order cannot be cancelled.
        </p>
        <h2>Returns & Change of Mind</h2>
        <p>
          Due to the limited-edition, personalized nature of signed books, we do
          not offer returns, exchanges, or refunds for change of mind after
          delivery.
        </p>
        <h2>Damaged, Defective, or Incorrect Delivery (Free Replacement)</h2>
        <p>
          If your book arrives physically damaged in transit, has major print
          defects (such as missing, blank, or torn pages), or you received the
          wrong item, we will send a free replacement copy (or issue a full
          refund if all 100 Founding Edition copies are sold out).
        </p>
        <p>How to claim within 48 hours of delivery:</p>
        <ol>
          <li>
            Record a clear, unedited unboxing video starting before the outer
            sealed package is opened, clearly showing the shipping label and the
            damage or printing defect.
          </li>
          <li>
            Email{" "}
            <a href="mailto:levrizz.work@gmail.com">levrizz.work@gmail.com</a>{" "}
            or WhatsApp <a href="https://wa.me/919302522257">+91 9302522257</a>{" "}
            within 48 hours of delivery with your Order ID, unboxing video, and
            photos.
          </li>
        </ol>
        <p>
          Once verified (usually within 2 business days), we will dispatch a
          replacement copy at zero extra cost or initiate a full refund.
        </p>
        <h2>Refund Timeline</h2>
        <p>
          All approved refunds are processed through Razorpay back to the
          original payment method (UPI, card, or bank account) and typically
          reflect within 5 to 7 business days.
        </p>
      </>
    ),
    contact: (
      <>
        <p>
          For order tracking, address updates before dispatch, or damaged-book
          claims, reach us directly:
        </p>
        <p>Brand / Author: Aakash Dilliwar (@aakashrebuilds) — THE UNSAID</p>
        <p>
          Support Email:{" "}
          <a href="mailto:levrizz.work@gmail.com">levrizz.work@gmail.com</a>
        </p>
        <p>
          Phone / WhatsApp:{" "}
          <a href="https://wa.me/919302522257">+91 9302522257</a>
        </p>
        <p>Support Hours: Monday to Saturday, 10:00 AM – 6:00 PM IST</p>
        <p>
          Operating Address: Azad Chowk, Kasaridih, Durg, Chhattisgarh 491001,
          India
        </p>
        <p>Response Time: Usually within 24 to 48 business hours.</p>
      </>
    ),
  };
  return (
    <main className="policy">
      <a href="/">← The Unsaid</a>
      <h1>{current.title}</h1>
      <Rule />
      {sections[policy]}
      <nav aria-label="Legal and contact">
        {policies.map(({ slug, label }) => (
          <a
            href={"/" + slug}
            key={slug}
            aria-current={slug === policy ? "page" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </main>
  );
}
