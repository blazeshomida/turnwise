export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  image: string;
  type: "website" | "article";
}

export const siteConfig = {
  name: "Turnwise",
  title: "Turnwise",
  description: "A speedcubing app for timing solves and learning algorithms.",
  url: "https://example.com",
  image: "/og-image.png",
  type: "website",
} satisfies SiteConfig;

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}
