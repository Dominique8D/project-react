import { formatPostDate, getBlogPosts } from './blog-utils';

const TEST_NAMES = {
  dutchDate: 'formats dates in Dutch for the Dutch site language',
  englishDate: 'formats dates in British English for the English site language',
  postRegistration: 'registers the implementation modes post first for each language',
};
const LANGUAGES = {
  dutch: 'nl',
  english: 'gb',
};
const POST_DATE = '2026-11-20';
const EXPECTED_DATES = {
  dutch: '20 november 2026',
  english: '20 November 2026',
};
const IMPLEMENTATION_MODES_POST = {
  titleKey: 'posts.implementationModes',
  publishedAt: '2026-12-30',
};
const EXPECTED_POSTS = {
  dutch: {
    ...IMPLEMENTATION_MODES_POST,
    file: '/blog/nl/implementation_modes.md',
  },
  english: {
    ...IMPLEMENTATION_MODES_POST,
    file: '/blog/gb/implementation_modes.md',
  },
};

describe('formatPostDate', () => {
  it(TEST_NAMES.dutchDate, () => {
    expect(formatPostDate(POST_DATE, LANGUAGES.dutch)).toBe(EXPECTED_DATES.dutch);
  });

  it(TEST_NAMES.englishDate, () => {
    expect(formatPostDate(POST_DATE, LANGUAGES.english)).toBe(EXPECTED_DATES.english);
  });
});

describe('getBlogPosts', () => {
  it(TEST_NAMES.postRegistration, () => {
    expect(getBlogPosts(LANGUAGES.dutch)[0]).toEqual(EXPECTED_POSTS.dutch);
    expect(getBlogPosts(LANGUAGES.english)[0]).toEqual(EXPECTED_POSTS.english);
  });
});
