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
        <p>{"Effective Date: December 29, 2026"}</p>
        <p>
          {"Website: "}
          <a href="https://theunsaidbook.in">{"https://theunsaidbook.in"}</a>
        </p>
        <p>{"Seller / Author: Aakash Dilliwar (@aakashrebuilds)"}</p>
        <p>
          {
            "By accessing theunsaidbook.in, submitting checkout details, or purchasing THE UNSAID through Razorpay, you enter into a binding agreement governed by these Terms & Conditions, together with our Privacy Policy, Shipping & Delivery Policy, and Refund, Return & Cancellation Policy."
          }
        </p>
        <h2>{"1. Eligibility & Authority"}</h2>
        <p>
          {
            "You represent that you are at least 18 years old (or transacting with verifiable parental/guardian consent), legally capable of entering into a contract under the Indian Contract Act, 1872, and authorized to use the UPI ID, card, or bank account selected at checkout."
          }
        </p>
        <h2>{"2. Edition Details, Copy Numbering & Inscription Rules"}</h2>
        <p>
          {
            "THE UNSAID (First Founding Edition) is a limited physical paperback pressing of 100 hand-numbered, author-signed copies releasing on January 1, 2027."
          }
        </p>
        <p>
          {
            "Number Assignment: Specific copy numbers (1 through 100) are assigned solely at our discretion in order of verified payment capture (not when a form is opened or a payment fails/pends). We do not guarantee any requested number."
          }
        </p>
        <p>
          {
            "Personal Inscription Field: Entering a name for page one is optional. You are solely responsible for the exact spelling entered at checkout. Misspellings caused by buyer input do not qualify as defects, replacements, or refunds."
          }
        </p>
        <p>
          {
            "Right to Refuse Objectionable Text: We reserve the right to omit or decline any inscription text that is abusive, obscene, defamatory, hateful, unlawful, impersonating another person, promotional/URL-based, or exceeds a plain personal name/short dedication, and instead ship the copy with a standard author signature. Such omission does not constitute a defect or ground for cancellation or refund."
          }
        </p>
        <p>
          {
            "Hand-Signed Variation: Slight variations in paper tone, ink flow, trim tolerances, or handwritten signatures/numbering are normal attributes of a hand-signed limited pressing and are not defects."
          }
        </p>
        <h2>{"3. Anti-Scalping, Order Caps & Suspected Fraud"}</h2>
        <p>
          {
            "To preserve fair access across India, purchases are capped at a maximum of 2 copies per person, household, phone number, email address, or shipping address unless approved in writing beforehand."
          }
        </p>
        <p>
          {
            "Automated ordering, bots, proxy checkouts, false identities, or bulk purchasing intended for unauthorized commercial scalping are prohibited. We may cancel excess or suspected fraudulent/unauthorized orders before dispatch and issue a full refund (without penalty or cancellation fee) to the original payment source."
          }
        </p>
        <h2>{"4. Pricing, Taxes & Pre-Order Schedule"}</h2>
        <p>
          {
            "All prices are listed in Indian Rupees (INR / ₹) and displayed transparently as a single total before payment, with no hidden add-ons or pre-ticked checkboxes."
          }
        </p>
        <p>
          {
            "Orders are confirmed only after Razorpay verifies successful payment capture. If an amount is debited without order confirmation due to a network/bank failure, it is automatically reversed by the banking/Razorpay channel per standard settlement cycles."
          }
        </p>
        <p>
          {
            "Pre-Order Dispatch: Because all 100 copies are individually numbered, signed, and inspected by hand, the agreed dispatch window for Founding Edition pre-orders is January 8 to January 10, 2027 (not January 1, 2027), followed by courier transit as set out in our Shipping & Delivery Policy. Purchasing confirms acceptance of this pre-order schedule."
          }
        </p>
        <h2>{"5. Intellectual Property, Anti-Piracy & Strict Use License"}</h2>
        <p>
          {
            "Notice of Rights Under the Indian Copyright Act, 1957: All text, frameworks, terminology, chapter structures, case transcripts, visual diagrams, typography, cover artwork, layout, copywriting, and website assets inside THE UNSAID and on theunsaidbook.in are the exclusive copyrighted intellectual property of Aakash Dilliwar (@aakashrebuilds), who also retains all moral rights under Section 57 of the Copyright Act, 1957 (including attribution and protection against distortion or mutilation)."
          }
        </p>
        <p>
          {
            "Buying a physical copy transfers ownership of that physical object only—it grants zero license, title, or permission to reproduce or commercially exploit the work inside it. You explicitly agree NOT to:"
          }
        </p>
        <p>
          {
            "Scan, photocopy, photograph full pages, OCR, digitize, or convert any chapter or the full book into a PDF, EPUB, audiobook, slide deck, or digital copy—whether sold or shared for free (including via Telegram, WhatsApp, Discord, Google Drive, torrent/file-sharing sites, or cloud links)."
          }
        </p>
        <p>
          {
            "Repackage, summarize substantially, teach, translate, narrate verbatim, or adapt the book's content into paid or free courses, workshops, coaching scripts, newsletters, YouTube/Instagram/Reel scripts, ebooks, or competing products."
          }
        </p>
        <p>
          {
            "Upload, scrape, input, or feed any substantial portion of the book into AI models, LLMs, or automated training/fine-tuning/RAG datasets for reproduction, cloning, or derivative output."
          }
        </p>
        <p>
          {
            "Alter, remove, forge, or obscure copyright notices, Founding Edition plates, or signatures, or manufacture/sell counterfeit copies or represent yourself as an authorized distributor or reseller."
          }
        </p>
        <p>
          {
            'Permitted Use Clarification: Brief quotation strictly within the statutory limits of "fair dealing" under Section 52 of the Copyright Act, 1957 (such as genuine short book reviews, news reporting, or non-commercial academic citation with clear attribution to Aakash Dilliwar / THE UNSAID), or bona fide private resale of a single lawfully owned, unaltered second-hand physical copy, is not restricted by this clause.'
          }
        </p>
        <p>
          {
            "Explicit Notice of Legal Remedies: By accepting these Terms at checkout, you acknowledge copyright ownership and cannot claim ignorance of copyright protection. Any unauthorized copying, sharing, digital leakage, or commercial misuse constitutes infringement under Section 51, exposing the infringer to:"
          }
        </p>
        <p>
          {
            "Civil remedies (Section 55 & 58): Interim and permanent injunctions, damages, account of profits, legal costs, and surrender/destruction of infringing copies—enforceable in the District/Commercial Court where the author resides or carries on business (Durg, Chhattisgarh) under Section 62."
          }
        </p>
        <p>
          {
            "Criminal remedies (Sections 63, 63A & 64): Knowing infringement is punishable by 6 months to 3 years of imprisonment and a fine of ₹50,000 to ₹2,00,000 (1 to 3 years and ₹1,00,000 to ₹2,00,000 for repeat conviction), along with police seizure powers."
          }
        </p>
        <p>
          {
            "Traceability: Physical copies and promotional materials may carry subtle batch/edition markers to help trace unauthorized reproductions to source."
          }
        </p>
        <h2>{"6. No Professional Advice & No Guaranteed Outcomes"}</h2>
        <p>
          {
            "THE UNSAID is published strictly for educational, commentary, and informational purposes. Nothing in the book, website, or accompanying materials constitutes licensed psychological therapy, psychiatric/medical care, legal counsel, HR/employment advice, or financial advice."
          }
        </p>
        <p>
          {
            "Probabilistic Observations, Not Proof: Behavioral concepts, cues, and communication patterns discussed are observational frameworks—never forensic lie-detection proof, courtroom evidence, or certainty about another person's intent or character."
          }
        </p>
        <p>
          {
            'Editorial Language: Persuasive or punchy phrases used on the website or book cover (such as "read the room," "cheat sheet," or "untouchable") describe personal clarity and communication mindset—not literal guarantees, supernatural perception, or promised financial, dating, legal, or career outcomes.'
          }
        </p>
        <p>
          {
            "Illustrative Case Examples: Case scripts and dialogues are educational illustrations (including composite/anonymized scenarios) showing communication dynamics. You must rely on your own judgment and comply with all laws regarding consent, privacy, harassment, stalking, defamation, and workplace conduct when applying any idea."
          }
        </p>
        <h2>{"7. Buyer Conduct & Indemnification"}</h2>
        <p>
          {
            "You agree not to use concepts from THE UNSAID to harass, threaten, deceive, unlawfully coerce, defame, or harm any person, or to violate any Indian law. You agree to indemnify and hold harmless Aakash Dilliwar from third-party claims, losses, liabilities, and reasonable legal expenses directly arising out of: (a) your breach of these Terms or copyright piracy, (b) unlawful or abusive conduct toward third parties, or (c) any bad-faith payment dispute or fraudulent submission made by you."
          }
        </p>
        <h2>{"8. Payment Disputes & Bad-Faith Chargebacks"}</h2>
        <p>
          {
            "If you experience any issue with your order or delivery, please contact our Grievance Officer first using the details in Section 12 so we can resolve it promptly. By completing payment through Razorpay, you authorize us to submit—solely to contest any chargeback, reversal, or dispute—your order confirmation, IP/device timestamp, explicit T&C consent log, assigned copy number and inscription photo, pre-dispatch parcel weight and sealed-package photo, courier POD/OTP, and written support history to Razorpay, NPCI, card networks, and your issuing bank. Where a chargeback is finally resolved against you as fraudulent or unwarranted after verified delivery of an undamaged copy, we reserve the right to recover the unpaid order value plus actual non-refundable dispute/network processing fees charged to us, and to bar you from future editions or waitlists. Nothing in this clause restricts your statutory rights to seek lawful redress."
          }
        </p>
        <h2>{"9. Limitation of Liability"}</h2>
        <p>
          {
            "To the maximum extent permitted by applicable Indian law, our total cumulative liability arising out of or relating to your purchase, website use, or THE UNSAID shall not exceed the actual amount paid by you for the specific order giving rise to the claim. We are not liable for indirect, incidental, reputational, emotional, relationship, employment, or consequential losses resulting from your interpretation or application of the book."
          }
        </p>
        <h2>{"10. Force Majeure"}</h2>
        <p>
          {
            "We are not liable for dispatch or delivery delays caused by events beyond our reasonable control, including natural disasters, severe weather, strikes, transport lockouts, government restrictions, printing-press breakdowns, power/internet outages, or nationwide courier disruptions. Where an event prevents fulfillment altogether for an extended period, affected prepaid orders will receive a full refund per Section 2 of our Refund Policy."
          }
        </p>
        <h2>
          {"11. General Legal Terms (Severability, Waiver & Entire Agreement)"}
        </h2>
        <p>
          {
            "If any clause of these Terms is held invalid or unenforceable by a court or Consumer Commission, the remaining clauses continue in full force. Failure to enforce any right does not waive it. These Terms and the linked policies form the entire agreement between you and us, superseding prior social media captions, DMs, or oral remarks."
          }
        </p>
        <h2>{"12. Governing Law, Jurisdiction & Grievance Contact"}</h2>
        <p>
          {
            "These Terms are governed by the laws of India. Subject to non-waivable statutory consumer rights (including your right to approach the appropriate Consumer Disputes Redressal Commission having jurisdiction under the Consumer Protection Act, 2019), any civil disputes shall be subject to the exclusive jurisdiction of the courts in Durg, Chhattisgarh, India."
          }
        </p>
        <p>{"Grievance Officer: Aakash Dilliwar (@aakashrebuilds)"}</p>
        <p>
          {"Email: "}
          <a href="mailto:levrizz.work@gmail.com">{"levrizz.work@gmail.com"}</a>
          {" | Phone / WhatsApp: "}
          <a href="https://wa.me/919302522257">{"+91 9302522257"}</a>
        </p>
        <p>
          {"Address: Azad Chowk, Kasaridih, Durg, Chhattisgarh 491001, India"}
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
        <p>Legal Name / Proprietor: Aakash Dilliwar</p>
        <p>
          Brand / Author Handle: <strong>@Aakashrebuilds</strong> — THE UNSAID
        </p>
        <p>
          Website:{" "}
          <a href="https://theunsaidbook.in/">https://theunsaidbook.in/</a>
        </p>
        <p>
          Support & Grievance Email:{" "}
          <a href="mailto:levrizz.work@gmail.com">levrizz.work@gmail.com</a>
        </p>
        <p>
          Phone / WhatsApp Support:{" "}
          <a href="https://wa.me/919302522257">+91 9302522257</a>
        </p>
        <p>Support Hours: Monday to Saturday, 10:00 AM – 6:00 PM IST</p>
        <p>
          Principal Operating Address: Azad Chowk, Kasaridih, Durg, Chhattisgarh
          491001, India
        </p>
        <p>Grievance Officer: Aakash Dilliwar (same contact details above)</p>
        <p>
          Response SLA: Ticket number, complaint copy, and acknowledgement
          within 48 hours; full resolution within 30 days (typical replies
          within 24–48 business hours).
        </p>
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
