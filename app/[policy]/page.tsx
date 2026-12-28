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
        <p>{"Effective Date: December 29, 2026"}</p>
        <p>
          {"Website: "}
          <a href="https://theunsaidbook.in">{"https://theunsaidbook.in"}</a>
        </p>
        <p>
          {"Data Fiduciary / Operated By: Aakash Dilliwar (@aakashrebuilds)"}
        </p>
        <p>
          {"This Privacy Policy describes how "}
          <a href="https://theunsaidbook.in">{"theunsaidbook.in"}</a>
          {
            ' ("we", "us", "our") collects, uses, stores, discloses, and protects your personal information when you visit our website, join our waitlist, or purchase THE UNSAID (First Founding Edition). It is framed in line with applicable provisions of the Information Technology Act, 2000 (and rules framed thereunder) and prepared for alignment with India\'s Digital Personal Data Protection (DPDP) Act, 2023 and DPDP Rules, 2025 (whose core Data Fiduciary obligations take effect on May 13, 2027).'
          }
        </p>
        <ul>
          <li>
            {
              "Identity & Contact Data: Full name, optional inscription name requested for page one, email address, and mobile/WhatsApp number."
            }
          </li>
          <li>
            {
              "Shipping & Delivery Data: Complete street address, landmark, city, state, and 6-digit Indian PIN code."
            }
          </li>
          <li>
            {
              "Order & Payment Metadata: Order ID, copy number assigned, payment status, timestamp, and Razorpay Payment ID / Refund Reference Number (RRN/ARN). We never collect or store your card numbers, CVV, UPI PIN, or banking passwords. All payments are processed directly by Razorpay under PCI-DSS security standards."
            }
          </li>
          <li>
            {
              "Verification, Consent & Anti-Fraud Logs: Checkout consent timestamps, IP address, browser/device metadata, pre-dispatch packing records (parcel weight, outer-seal photo, and numbered-plate photo), courier Proof of Delivery (POD/OTP), support communications, and any unboxing video or photographs you submit for a damage claim."
            }
          </li>
          <li>
            {
              "Cookies & Analytics: Essential session cookies and performance/analytics tools (such as Google Analytics or Meta Pixel, if enabled) to maintain site functionality, measure campaign reach, and detect bot or automated abuse."
            }
          </li>
        </ul>
        <p>{"We process your data strictly for specified, lawful purposes:"}</p>
        <ul>
          <li>
            {
              "Fulfilling, hand-numbering, personally signing/inscribing, packing, and shipping your physical book across India."
            }
          </li>
          <li>
            {
              "Sending transactional receipts, dispatch notifications, courier tracking links, and support replies via email, SMS, or WhatsApp."
            }
          </li>
          <li>
            {
              "Reviewing damage, defect, cancellation, or refund claims and contesting unauthorized or bad-faith payment chargebacks."
            }
          </li>
          <li>
            {
              "Sending edition-release or waitlist updates only where you have opted in or joined the waitlist (unsubscribe anytime)."
            }
          </li>
          <li>
            {
              "Meeting statutory Indian tax, accounting, consumer-grievance, and legal compliance duties."
            }
          </li>
        </ul>
        <p>
          {
            "We do not sell, rent, or trade your personal information. Data is shared strictly on a need-to-know basis with:"
          }
        </p>
        <ul>
          <li>
            {
              "Payment Gateway (Razorpay) to process payments, issue refunds, and resolve payment disputes or chargebacks."
            }
          </li>
          <li>
            {
              "Courier & Logistics Partners (such as NimbusPost, Shiprocket, Delhivery, or DTDC) to deliver your parcel and trigger delivery alerts/OTP verification."
            }
          </li>
          <li>
            {
              "Technology & Hosting Providers (website hosting, transactional email, cloud storage) bound by confidentiality obligations."
            }
          </li>
          <li>
            {
              "Banks, Card Networks, NPCI, Regulators, or Courts where required by applicable Indian law or strictly necessary to defend a payment dispute, copyright infringement claim, or legal proceeding."
            }
          </li>
        </ul>
        <p>
          {
            "All website and checkout traffic is secured over HTTPS/TLS encryption with restricted access controls. Order, billing, consent, packing-verification, and dispute records are retained only for as long as required to fulfill delivery, handle grievance or chargeback windows, enforce intellectual property rights, and satisfy Indian tax and accounting laws. Waitlist entries are retained until you unsubscribe or request deletion."
          }
        </p>
        <p>
          {
            "You may request access to the personal information we hold about you, ask to correct inaccurate contact or shipping details prior to dispatch, withdraw consent for non-transactional updates, or request deletion of data no longer required for legal, tax, order-fulfillment, or dispute-resolution purposes by emailing "
          }
          <a href="mailto:levrizz.work@gmail.com">{"levrizz.work@gmail.com"}</a>
          {"."}
        </p>
        <p>
          {
            "Purchases on this website must be made by individuals aged 18 or older, or with the involvement and consent of a parent or legal guardian."
          }
        </p>
        <p>
          {
            "Changes take effect upon posting on this page with an updated Effective Date."
          }
        </p>
        <ul>
          <li>{"Name: Aakash Dilliwar"}</li>
          <li>
            {
              "Designation: Proprietor / Author & Grievance Officer (@aakashrebuilds)"
            }
          </li>
          <li>
            {"Email: "}
            <a href="mailto:levrizz.work@gmail.com">
              {"levrizz.work@gmail.com"}
            </a>
          </li>
          <li>{"Phone / WhatsApp: +91 9302522257"}</li>
          <li>
            {"Address: Azad Chowk, "}
            <a href="https://www.google.com/maps/search/Kasaridih,+Durg,+Chhattisgarh+491001,+India?entry=gmail&source=g">
              {"Kasaridih, Durg, Chhattisgarh 491001, India"}
            </a>
          </li>
        </ul>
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
