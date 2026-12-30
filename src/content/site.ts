/** Owner-confirmed public identity only; no private resume/contact material belongs here. */
export const siteIdentity = {
  siteName: 'antoniocamacho.dev',
  siteUrl: 'https://antoniocamacho.dev/',
  ownerName: 'Antonio Camacho Mira',
  linkedInUrl: 'https://www.linkedin.com/in/antonio-camacho-mira/',
  githubUrl: 'https://github.com/toni269',
  /** The only address the site publishes. A fork without one leaves it undefined. */
  email: 'hello@antoniocamacho.dev' as string | undefined,
} as const;

export interface ContactLink {
  /** The email link's label is translated; the others are names. */
  label: string;
  href: string;
}

/** Contact destinations; a link without an address is left out. */
export function contactLinks(
  site: { email?: string; linkedInUrl: string; githubUrl: string },
  emailLabel = 'Email',
): ContactLink[] {
  return [
    ...(site.email
      ? [{ label: emailLabel, href: `mailto:${site.email}` }]
      : []),
    { label: 'LinkedIn', href: site.linkedInUrl },
    { label: 'GitHub', href: site.githubUrl },
  ];
}
