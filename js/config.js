/* ============================================================
   DL PACKERS & MOVERS — GLOBAL CONFIG
   Edit values here once. They propagate to header, footer,
   contact section, and phone/email links across all pages.
   ============================================================ */

const DL_CONFIG = {
  businessName: "DL Packers & Movers",
  shortName: "DL Packers & Movers",

  // ---- CONTACT DETAILS ----
  phone: "+917019806135",
  phoneDisplay: "+91 70198 06135",
  email: "dlpackersandmovers@gmail.com",
  emailDisplay: "dlpackersandmovers@gmail.com",

  location: "Beside Taj Chicken Center, Jagruthi Nagar, Cowl Bazar, Ballari, Karnataka, India",
  locationUrl: "https://maps.app.goo.gl/5sxPSaFrLR5SHPjj7",

  // ---- NAVIGATION ----
  nav: [
    { label: "Home",     href: "/" },
    { label: "About",    href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Contact",  href: "contact.html" },
  ],

  // ---- FOOTER COLUMNS ----
  footerServices: [
    { label: "Household Shifting", href: "household-shifting.html" },
    { label: "Office Relocation", href: "office-relocation.html" },
    { label: "Local Shifting", href: "local-shifting.html" },
    { label: "Domestic Relocation", href: "domestic-relocation.html" },
    { label: "Packing & Unpacking", href: "packing-unpacking.html" },
    { label: "Loading & Unloading", href: "loading-unloading.html" },
  ],

  footerDescription:
    "A professional relocation service based in Ballari, Karnataka, offering careful packing, safe handling, and organised transportation for homes and offices.",

  copyrightYear: 2026,
};

// Freeze to prevent accidental mutation
Object.freeze(DL_CONFIG);
window.DL_CONFIG = DL_CONFIG;