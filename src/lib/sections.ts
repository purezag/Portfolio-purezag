export const SECTIONS = ["home", "work", "about", "contact"] as const;

export type SectionId = (typeof SECTIONS)[number];
