export const site = {
  name: "Mechi Oliverio",
  url: "https://mechioliverio.com",
  description:
    "Mechi Oliverio, actriz argentina en Madrid. Teatro, cortometrajes y reel: Madres, Me lo dijeron mil veces, Amor a Primera Call y Terapia de Pareja.",
  email: "mechi.oliverio@gmail.com",
  instagram: "https://www.instagram.com/mechioliverio/",
  googleTagId: "GT-NNV7PCFB",
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Reel", href: "/reel" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Amor a Primera Call", href: "/projects/amor-a-primera-call" },
      { label: "Madres", href: "/projects/madres" },
      { label: "Me lo dijeron mil veces", href: "/projects/me-lo-dijeron-mil-veces" },
      { label: "Terapia de Pareja", href: "/projects/terapia-de-pareja" },
    ],
  },
  { label: "Photos", href: "/photos" },
  { label: "Contact", href: "/contact" },
];
