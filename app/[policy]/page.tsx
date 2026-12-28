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
        <p>{"Effective Date: December 29, 2026"}</p>
        <h2>{"1. India-Only Serviceability (No International Forwarding)"}</h2>
        <p>
          {
            "The 100-copy Founding Edition ships strictly to serviceable domestic PIN codes within India via courier partners (such as NimbusPost, Shiprocket, Delhivery, or DTDC). We do not offer international shipping, and we accept no responsibility for damage, loss, or customs issues occurring after delivery to a third-party international freight forwarder or re-shipper arranged by the buyer."
          }
        </p>
        <h2>{"2. Pre-Order Release & Dispatch Timeline"}</h2>
        <p>{"Official Release Date: January 1, 2027."}</p>
        <p>
          {
            "Founding Edition Dispatch Window: Because every book is personally hand-numbered, signed, inscribed, inspected, and packed by hand, pre-order dispatches are scheduled to begin between January 8 and January 10, 2027, in the exact sequence payments are verified."
          }
        </p>
        <p>
          {
            "Subsequent Orders: Any orders confirmed after dispatch begins are typically dispatched within 3 to 5 business days (excluding Sundays and public holidays)."
          }
        </p>
        <p>{"Estimated Transit Time After Dispatch:"}</p>
        <p>{"Metro & Major Cities: Typically 3 to 6 business days."}</p>
        <p>
          {
            "Other Serviceable Indian Towns/PIN Codes: Typically 6 to 10 business days."
          }
        </p>
        <p>
          {
            "Transit durations are estimates and may vary due to weather, local restrictions, or courier delays."
          }
        </p>
        <h2>{"3. Pre-Dispatch Verification & Packing Logs"}</h2>
        <p>
          {
            "Before sealing each parcel, we inspect the book and log verification records including: (a) the assigned hand-numbered copy/inscription plate photo, (b) condition check of the cover/spine, (c) outer-seal packaging photo, and (d) exact packed parcel weight. These records help resolve courier disputes or tampering investigations quickly and fairly."
          }
        </p>
        <h2>{"4. Shipping Charges, Address Changes & Tracking"}</h2>
        <p>
          {
            "Any applicable shipping charge is shown clearly before payment on Razorpay."
          }
        </p>
        <p>
          {"You may request an address correction by emailing "}
          <a href="mailto:levrizz.work@gmail.com">{"levrizz.work@gmail.com"}</a>
          {" or WhatsApp "}
          <a href="https://wa.me/919302522257">{"+91 9302522257"}</a>
          {
            " only before the parcel is packed/handed over to the courier. Once dispatched, rerouting is not possible."
          }
        </p>
        <p>
          {
            "A live tracking link is sent via email and/or SMS/WhatsApp once your parcel is picked up."
          }
        </p>
        <h2>{"5. Failed Delivery, Refusal & Return-to-Origin (RTO)"}</h2>
        <p>
          {
            "Couriers typically make up to 3 delivery attempts (often using OTP or phone confirmation). If a shipment is marked RTO due to an incorrect/incomplete address, wrong PIN code, unreachable phone number, refusal to accept delivery, or repeated unavailability:"
          }
        </p>
        <p>
          {
            "Re-dispatch requires buyer payment of actual return-shipping plus fresh re-dispatch charges."
          }
        </p>
        <p>
          {
            "Abandoned personalized copies that are returned to origin after valid courier attempts are not eligible for refund, as inscribed limited-edition books cannot be resold. (If an order was never attempted due to verified courier fault and cannot be re-delivered, statutory refund/replacement remedies apply.)"
          }
        </p>
      </>
    ),
    refund: (
      <>
        <p>{"Effective Date: December 29, 2026"}</p>
        <p>{"Operated By: Aakash Dilliwar (@aakashrebuilds)"}</p>
        <p>
          {
            "Framed in accordance with the Consumer Protection Act, 2019, the Consumer Protection (E-Commerce) Rules, 2020, and the Consumer Protection (E-Commerce) (Amendment) Rules, 2026 (effective January 1, 2027), plus applicable RBI and Razorpay guidelines."
          }
        </p>
        <h2>{"1. Strict No-Return / No-Refund Policy (Change of Mind)"}</h2>
        <p>
          {
            "The First Founding Edition of THE UNSAID is a strictly limited 100-copy collectible pressing, individually hand-numbered, author-signed, and optionally inscribed to the buyer's requested name."
          }
        </p>
        <p>
          {
            "All sales are final for change-of-mind reasons. No returns, exchanges, partial refunds, digital swaps, or cancellations after personalization/dispatch are accepted for buyer's remorse, change of mind, dislike of the book's opinions/style/tone, failure to read the product description or pre-order timeline before paying, or spelling typos entered by the buyer in the inscription field."
          }
        </p>
        <p>
          {
            "Normal Hand-Signed Variations Are Not Defects: Slight differences in matte cover tone, paper grain, ink density, minor trim tolerances, or handwritten signatures/inscriptions do not qualify for refund or replacement."
          }
        </p>
        <p>
          {
            "Statutory Rights Notice: Nothing in this policy waives your legal rights under Indian consumer law for genuinely damaged, defective, spurious, misdescribed, wrong, or undelivered orders (Section 3 below)."
          }
        </p>
        <h2>{"2. Order Cancellations"}</h2>
        <p>
          {
            "Within 24 Hours (Before Personalization/Dispatch): You may cancel within 24 hours of purchase, provided your copy has not yet been numbered, signed/inscribed, packed, or handed to the courier. Approved pre-personalization cancellations receive a 100% refund with zero cancellation fee."
          }
        </p>
        <p>
          {
            "After Personalization or Dispatch: Once inscribed/signed or dispatched, orders cannot be cancelled."
          }
        </p>
        <p>
          {
            "If We Cancel: If we must cancel your confirmed order (e.g., stock exhaustion, unserviceable PIN code, press defect, or security/fraud hold), we issue a 100% refund with zero deduction within 5 to 7 working days."
          }
        </p>
        <p>
          {"Email "}
          <a href="mailto:levrizz.work@gmail.com">{"levrizz.work@gmail.com"}</a>
          {
            " (Cancellation Request — [Order ID]) with your full name, phone number, and Razorpay Payment ID."
          }
        </p>
        <h2>{"3. Eligible Exceptions (Free Replacement or Full Refund)"}</h2>
        <p>
          {
            "Under Rule 7(4) of the Consumer Protection (E-Commerce) Rules, 2020 and Section 2(47)(viii) of the Consumer Protection Act, 2019, you are entitled to a free replacement or full refund if verified evidence shows:"
          }
        </p>
        <p>
          {
            "Severe Transit Damage: Crushed spine, torn cover, water damage inside a sealed parcel, or ripped pages rendering the book materially damaged/unreadable."
          }
        </p>
        <p>
          {
            "Printing / Binding Defects: Missing pages, blank pages, duplicated chapters, upside-down/misbound pages, or severe ink smudging affecting readability."
          }
        </p>
        <p>
          {
            "Wrong, Tampered, or Missing Item: Delivery of a different product or an empty/missing-item parcel."
          }
        </p>
        <p>
          {
            "Material Misdescription: The delivered book is materially different from the advertised product description."
          }
        </p>
        <p>
          {
            "Confirmed Loss / Non-Delivery: A prepaid order confirmed lost in transit or undelivered well past the stated Jan 8–10, 2027 pre-order dispatch window plus normal courier transit (without buyer-side address or unavailability fault)."
          }
        </p>
        <p>
          {
            "Minor Cosmetic Exclusions: Outer wrapper dust, minor mailer-bag creases with an intact book inside, or tiny corner scuffs under 2 mm from normal domestic handling do not qualify."
          }
        </p>
        <h2>{"4. Mandatory Unboxing Video & Return-Verification Protocol"}</h2>
        <p>
          {
            "To prevent fraudulent, post-reading, or swapped-copy claims, a continuous, unedited unboxing video is mandatory for standard and fast-track approval of all damage, defect, wrong-item, or missing-item claims."
          }
        </p>
        <h3>{"Required Video Criteria:"}</h3>
        <p>
          {
            "Start recording while the outer parcel is completely sealed and intact, before cutting any tape or opening the mailer."
          }
        </p>
        <p>
          {
            "Show the shipping label, barcode, Order ID, and recipient name clearly in focus for at least 3 seconds."
          }
        </p>
        <p>
          {
            "Rotate all 6 sides of the sealed parcel to show outer condition and any visible tampering."
          }
        </p>
        <p>
          {
            "Record in one uninterrupted, unedited take (no cuts, pauses, speed-ups, filters, or stitching)."
          }
        </p>
        <p>
          {
            "Open the parcel inside the frame, flip clearly through the book, and show the numbered Founding Edition plate alongside the exact defect, damage, or missing item."
          }
        </p>
        <p>{"Ensure bright, steady lighting with clear focus."}</p>
        <h3>{"Submission Window & Return of Damaged Copy:"}</h3>
        <p>
          {
            "Submit your claim within 48 hours of confirmed courier delivery via email ("
          }
          <a href="mailto:levrizz.work@gmail.com">{"levrizz.work@gmail.com"}</a>
          {") or WhatsApp ("}
          <a href="https://wa.me/919302522257">{"+91 9302522257"}</a>
          {
            ") with your Order ID, Razorpay Payment ID, issue description, preference (Replacement or Full Refund), 2–3 clear photos, and the unedited unboxing video (or a view-enabled Google Drive link if oversized)."
          }
        </p>
        <p>
          {
            'Reverse Pickup Condition (Stops "Keep & Refund" Abuse): For verified damaged/defective/wrong items, we pay 100% of reverse-pickup / return shipping costs and charge zero restocking fees. However, if we arrange reverse pickup, the exact hand-numbered copy matching our pre-dispatch plate photo must be handed back (unwritten-in and without additional deliberate damage) before or upon issuance of a replacement or refund. Refusal to return the verified damaged/defective unit may hold the replacement/refund until returned.'
          }
        </p>
        <p>
          {
            "Remedy Selection: Replacement copies are shipped free when stock remains in the 100-copy batch. If the Founding Edition is sold out—or where you are legally entitled to and elect a refund for a verified defective, spurious, misdescribed, or undelivered order—we issue a full refund including shipping paid."
          }
        </p>
        <p>
          {
            "Manual Review / Statutory Fairness Clause: While an unedited unboxing video is strictly required for fast-track approval, if you are genuinely unable to provide a video due to unforeseen circumstances, our Grievance Officer will still review the claim on merits using corroborating proof (timestamped outer-parcel photos, shipping label, invoice, defect photos, parcel weight comparison against our dispatch log, and courier remarks) under Indian consumer law. Unsubstantiated claims showing signs of post-delivery misuse, deliberate damage, or copy swapping will be declined in writing with reasons."
          }
        </p>
        <h2>{"5. Refund Mode, Timelines & Tracking"}</h2>
        <p>
          {
            "Original Payment Method Only: All approved refunds are credited via Razorpay back to your original UPI, card, or bank account. No cash refunds or third-party account transfers."
          }
        </p>
        <p>
          {
            "Review Window: Decisions are issued in writing within 2 business days of receiving complete evidence."
          }
        </p>
        <p>
          {
            "Credit Timeline: Normal Razorpay refunds typically reflect within 5 to 7 working days depending on your bank/card cycle (always within the 30-day statutory period under Section 2(47)(viii) of the Consumer Protection Act, 2019). (Note: Under Razorpay's system rules, normal refunds cannot be initiated past 6 months from capture.)"
          }
        </p>
        <p>
          {
            "Refund Reference: We share your Razorpay Refund Reference Number (RRN/ARN where issued) by email so you can track it with your bank."
          }
        </p>
        <h2>{"6. Chargebacks & Good-Faith Resolution"}</h2>
        <p>
          {
            "Contact our Grievance Officer first before initiating a bank/UPI dispute so we can resolve genuine issues quickly. Filing an unfounded chargeback after confirmed delivery of an undamaged copy may result in submitting your order, consent, packing-weight, numbered-plate, and delivery-POD logs to Razorpay and the issuing bank (see Section 8 of our Terms & Conditions)."
          }
        </p>
        <h2>{"7. Grievance Redressal & External Escalation"}</h2>
        <p>{"Grievance Officer: Aakash Dilliwar (@aakashrebuilds)"}</p>
        <p>
          {"Email: "}
          <a href="mailto:levrizz.work@gmail.com">{"levrizz.work@gmail.com"}</a>
          {" | Phone / WhatsApp: "}
          <a href="https://wa.me/919302522257">{"+91 9302522257"}</a>
        </p>
        <p>{"Hours: Monday to Saturday, 10:00 AM – 6:00 PM IST"}</p>
        <p>
          {"Address: Azad Chowk, Kasaridih, Durg, Chhattisgarh 491001, India"}
        </p>
        <h3>{"Complaint Handling Workflow:"}</h3>
        <p>{"Every complaint receives a unique Complaint Ticket Number."}</p>
        <p>
          {
            "We acknowledge your complaint within 48 hours and provide you a written copy of your recorded complaint (in line with the Consumer Protection (E-Commerce) (Amendment) Rules, 2026 effective January 1, 2027)."
          }
        </p>
        <p>
          {
            "We communicate a final resolution in writing within one (1) month (30 days) of receipt."
          }
        </p>
        <h3>{"If Unresolved:"}</h3>
        <p>
          {
            "National Consumer Helpline (NCH): Call toll-free 1915 or 1800-11-4000, SMS/WhatsApp 8800001915, or register at "
          }
          <a href="https://consumerhelpline.gov.in">
            {"https://consumerhelpline.gov.in"}
          </a>
        </p>
        <p>
          {
            "Consumer Commission (e-Jagriti): File formally through the official e-Jagriti portal (linked from "
          }
          <a href="https://consumerhelpline.gov.in">
            {"https://consumerhelpline.gov.in"}
          </a>
          {
            ") before the appropriate District Consumer Disputes Redressal Commission under the Consumer Protection Act, 2019."
          }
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
