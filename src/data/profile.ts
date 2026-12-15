export const stack = ["TypeScript", "JavaScript", "React", "Next.js", "React Native", "Tailwind CSS", "Framer Motion", "GSAP"];

export const socials = [
  { label: "GitHub", handle: "@purezag", href: "https://github.com/purezag" },
  { label: "LinkedIn", handle: "/in/purezag", href: "https://www.linkedin.com/in/purezag/" },
  { label: "Instagram", handle: "@purezag", href: "https://instagram.com/purezag" },
];

export const email = "glhrmpureza@gmail.com";

export const whatsapp = { display: "(53) 99171-9709", number: "5553991719709" };

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`;
}
