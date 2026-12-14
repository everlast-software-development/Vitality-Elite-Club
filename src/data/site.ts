export const site = {
  name: "Vitality Elite Club",
  announcement: "Founding memberships now open — limited places for 2027",
  bookingHref: "/book",
  contact: {
    email: "hello@vitalityeliteclub.com",
    phone: "+00 000 000 0000",
    address: ["Clinic address line 1", "City, Postcode"],
    hours: "Mon – Sat, 8am – 8pm",
  },
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

export type NavItem = { label: string; href: string; mega?: boolean };

export const mainNav: NavItem[] = [
  { label: "Treatments", href: "/treatments", mega: true },
  { label: "NAD+ Science", href: "/science" },
  { label: "Membership", href: "/membership" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];
