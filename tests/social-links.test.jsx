import React from 'react';
import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { ContactLinks } from '../src/ContactLinks';
import { metadata } from '../src/meta';

afterEach(cleanup);
it('shows accessible social links with the supplied destinations in both contact layouts', () => {
  const { rerender } = render(<ContactLinks />);
  for (const [name, url] of [
    ['X', 'https://x.com/siddhi_tech'],
    ['Reddit', 'https://www.reddit.com/user/Siddhi_Tech/'],
    ['Instagram', 'https://www.instagram.com/tech.siddhi/'],
  ]) {
    expect(screen.getByRole('link', { name: `Visit Siddhi Tech on ${name}` }).getAttribute('href')).toBe(url);
    expect(metadata('/').schema['@graph'][0].sameAs).toContain(url);
  }
  rerender(<ContactLinks compact />);
  expect(screen.getByRole('link', { name: 'Visit Siddhi Tech on Reddit' }).querySelector('img').getAttribute('src')).toBe('/reddit.png');
  expect(screen.getByRole('link', { name: 'Visit Siddhi Tech on Instagram' }).querySelector('img')).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Visit Siddhi Tech on X' }).querySelector('img')).toBeTruthy();
});
