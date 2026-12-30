import { formatPostDate, getBlogPosts } from './blog-utils';

describe('formatPostDate', () => {
  it('formats dates in Dutch for the Dutch site language', () => {
    expect(formatPostDate('2026-11-20', 'nl')).toBe('20 november 2026');
  });

  it('formats dates in British English for the English site language', () => {
    expect(formatPostDate('2026-11-20', 'gb')).toBe('20 November 2026');
  });
});

describe('getBlogPosts', () => {
  it('registers the implementation modes post first for each language', () => {
    expect(getBlogPosts('nl')[0]).toEqual({
      titleKey: 'posts.implementationModes',
      file: '/blog/nl/implementation_modes.md',
      publishedAt: '2026-12-30',
    });
    expect(getBlogPosts('gb')[0]).toEqual({
      titleKey: 'posts.implementationModes',
      file: '/blog/gb/implementation_modes.md',
      publishedAt: '2026-12-30',
    });
  });
});
