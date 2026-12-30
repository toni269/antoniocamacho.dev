import { expect, it } from 'vitest';
import { contactLinks, siteIdentity } from '../../src/content/site';

it('offers LinkedIn and GitHub, and no email link while there is no address', () => {
  expect(siteIdentity.email).toBeUndefined();
  expect(contactLinks(siteIdentity)).toEqual([
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/antonio-camacho-mira/',
    },
    { label: 'GitHub', href: 'https://github.com/toni269' },
  ]);
});

it('puts the email link first once an address exists', () => {
  const links = contactLinks(
    { ...siteIdentity, email: 'someone@example.com' },
    'Correo',
  );
  expect(links.map((link) => link.label)).toEqual([
    'Correo',
    'LinkedIn',
    'GitHub',
  ]);
  expect(links[0]!.href).toBe('mailto:someone@example.com');
});
