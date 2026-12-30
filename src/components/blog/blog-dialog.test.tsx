import { fireEvent, render } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import '../../i18n';
import { LanguageProvider } from '../../context/language-context';
import BlogDialog from './blog-dialog';

const TEST_NAME = 'closes on backdrop clicks but not on dialog content clicks';
const TEST_URL = '/?lang=gb';
const HISTORY = {
  state: null,
  title: '',
};
const SELECTED_POST = {
  titleKey: 'posts.codespacesPages',
  file: '/blog/gb/codespaces_pages.md',
  publishedAt: '2026-11-20',
};
const SELECTORS = {
  dialog: 'dialog',
  content: 'article',
};
const ERRORS = {
  missingDialogContent: 'The blog dialog content was not rendered',
};

vi.mock('./blog-post', () => ({
  default: () => null,
}));

test(TEST_NAME, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, TEST_URL);
  const handleClose = vi.fn();
  const { container } = render(
    <LanguageProvider>
      <BlogDialog handleClose={handleClose} open={false} selectedPost={SELECTED_POST} />
    </LanguageProvider>,
  );
  const dialog = container.querySelector(SELECTORS.dialog);
  const content = container.querySelector(SELECTORS.content);

  if (dialog === null || content === null) {
    throw new Error(ERRORS.missingDialogContent);
  }

  fireEvent.click(content);
  expect(handleClose).not.toHaveBeenCalled();

  fireEvent.click(dialog);
  expect(handleClose).toHaveBeenCalledOnce();
});
