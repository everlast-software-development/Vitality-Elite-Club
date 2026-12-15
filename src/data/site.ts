export const site = {
  name: "Vitality Elite Club",
  bookingHref: "/contact",
  /** The online store where drips are bought (Everlast Wellness, WooCommerce). */
  storeHref: "https://everlastwellness.store",
  /** The medical centre behind the club. */
  operator: "Everlast Wellness Medical Center",
  contact: {
    email: "customer.service@ewmc.ae",
    phone: "+971 600 551 615",
    address: ["446 Al Khaleej Al Arabi St", "Al Bateen, Abu Dhabi, UAE"],
    /** Opening hours aren't listed on the current site; add them here when confirmed. */
    hours: "Call or email us to book your session",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/everlastwellness/" },
    { label: "Facebook", href: "https://www.facebook.com/everlastwellnessmc/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/everlastwellnessmc/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UC8BxCEjG34knpcKLoFLNUgg" },
  ],
};

export type NavItem = { label: string; href: string; mega?: boolean };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments", mega: true },
  { label: "Shop", href: "/shop" },
  { label: "About us", href: "/about" },
  { label: "Contact us", href: "/contact" },
];
