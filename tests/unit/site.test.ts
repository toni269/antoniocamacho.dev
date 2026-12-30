import { expect, it } from 'vitest';
import { contactLinks, siteIdentity } from '../../src/content/site';

it('publishes the approved address before the profiles', () => {
  expect(contactLinks(siteIdentity)).toEqual([
    { label: 'Email', href: 'mailto:hello@antoniocamacho.dev' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/antonio-camacho-mira/',
    },
    { label: 'GitHub', href: 'https://github.com/toni269' },
  ]);
});

it('leaves the email link out without an address', () => {
  const links = contactLinks({ ...siteIdentity, email: undefined });
  expect(links.map((link) => link.label)).toEqual(['LinkedIn', 'GitHub']);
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
