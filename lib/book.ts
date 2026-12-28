export const thickness = 26; // mm. Replace with the measured thickness when the corrected spine arrives.
export const number = (n: number) => String(n).padStart(3, "0");
export type Stock = {
  left: number;
  sold: number;
  next: number | null;
  amount: number;
  shipping: number | null;
  ready: boolean;
};
export const parts = [
  {
    part: "PART I",
    title: "See What People Leak",
    lines: [
      "Prologue: Why generosity is sometimes the cleanest trap.",
      "Chapter 01: Separating real human signals from meaningless noise.",
      "Chapter 02: Catching the split second words and reality break apart.",
      "Chapter 03: Reading who someone really is before they say hello.",
      "Chapter 04: Spotting a lie in real time, and the mistake almost everyone makes next.",
    ],
  },
  {
    part: "PART II",
    title: "Control the Subtext",
    lines: [
      "Chapter 05: Seeing straight past the masks people wear every day.",
      "Chapter 06: Making guarded people hand you the truth on their own.",
      "Chapter 07: The unfiltered art of attraction, desire, and why good people lose.",
    ],
  },
  {
    part: "PART III",
    title: "Command Any Room",
    lines: [
      "Chapter 08: Holding quiet power without raising your voice or turning cold.",
      "Chapter 09: Breaking autopilot and steering where an entire room looks.",
      "Chapter 10: Flipping resistance and guiding decisions without force.",
      "Chapter 11: Reading hidden intent through texts, DMs, and glowing screens.",
    ],
  },
  {
    part: "PART IV",
    title: "Execute Under Pressure",
    lines: [
      "Chapter 12: Locking names into memory, and staying sharp when stakes spike.",
      "Field Manual: 14-day pen-on-paper calibration logs and the 60-second Pre-Room Protocol.",
    ],
  },
];
export const policies = [
  { slug: "privacy", label: "Privacy Policy", title: "Privacy Policy" },
  { slug: "terms", label: "Terms & Conditions", title: "Terms & Conditions" },
  {
    slug: "shipping",
    label: "Shipping Policy",
    title: "Shipping & Delivery Policy",
  },
  {
    slug: "refund",
    label: "Refund & Cancellation",
    title: "Refund, Return & Cancellation Policy",
  },
  {
    slug: "contact",
    label: "Contact Us",
    title: "Contact Us & Grievance Redressal",
  },
];
