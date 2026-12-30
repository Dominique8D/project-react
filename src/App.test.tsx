import { expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import AppHeader from './components/app-header/app-header';
import { LanguageProvider } from './context/language-context';
import { ThemeProviderWrapper } from './providers/theme-provider-wrapper';
import SiteToolsPage from './pages/site-tools';
import Page404 from './pages/page-404';

const TEST_NAMES = {
  home: 'renders the English homepage',
  languageSwitch: 'updates translated content and document language when language changes',
  theme: 'applies custom theme colors and links to site tools',
  preview: 'previews custom colors in the app while adjusting a color control',
  colorControls: 'offers all custom theme color controls',
  export: 'exports the current custom theme as CSS for the theme provider',
  notFound: 'renders a useful translated 404 page',
};
const URLS = {
  englishHome: '/?lang=gb',
  dutchHome: '/?lang=nl',
  blog: '#/blog',
  siteTools: '#/site-tools',
  home: '#/',
};
const ROLES = {
  button: 'button',
  option: 'option',
  link: 'link',
  heading: 'heading',
  textbox: 'textbox',
  dialog: 'dialog',
};
const SELECTORS = {
  navigationLinks: 'nav a',
  anchor: 'a',
  customThemeApp: '[data-theme="custom"]',
  hiddenExportContent: '[aria-hidden="true"]',
};
const ATTRIBUTES = {
  href: 'href',
  style: 'style',
  type: 'type',
  readOnly: 'aria-readonly',
};
const HTML_INPUT_TYPES = {
  color: 'color',
};
const ATTRIBUTE_VALUES = {
  enabled: 'true',
};
const DIALOG_METHODS = {
  show: 'showModal',
  close: 'close',
};
const HISTORY = {
  state: null,
  title: '',
};
const TEXT = {
  projectTitle: /Project React/i,
  englishHomeTitle: /Welcome to Project React GB-EN/i,
  englishHomeDescription: /A React portfolio for blogs, tutorials, and experiments exploring new ideas and technologies/,
  englishOtherProjects: /Below, find blog posts and links to more projects/,
  englishBlogDescription: 'Guides, tutorials and technical notes',
  gameDevelopment: 'Game development',
  languageSwitchDutch: 'Taalkeuze — huidige taal: Nederlands',
  dutchEnglishOption: 'Engels',
  darkThemeButton: 'Theme — Dark',
  customThemeOption: 'Custom',
  accent: 'Accent',
  mainColor: 'Main color',
  themeCss: 'Theme CSS',
  themeExportButton: 'Export',
  themeErrorLabel: 'Errors',
  close: 'Close',
  dutchHomeDescription: /Een React-portfolio voor blogs, handleidingen en experimenten met nieuwe ideeën en technologieën/,
  dutchOtherProjects: /Hieronder vind je blogposts en links naar meer projecten/,
  dutchNotFoundTitle: 'Pagina niet gevonden',
  dutchNotFoundDescription: 'Deze pagina bestaat niet of de link is verplaatst.',
  dutchHomeLink: 'Terug naar start',
  englishNotFoundTitle: 'Page not found',
  englishHomeLink: 'Back to home',
  englishDocumentLanguage: 'en-GB',
};
const THEME_COLOR_LABELS = [
  'Background',
  'Raised surface',
  'Text',
  'Muted text',
  'Borders',
  'Main color',
  'Accent',
  'Success',
  'Errors',
];
const THEME_COLOR_LABEL_PATTERN = new RegExp(THEME_COLOR_LABELS.join('|'));
const COLORS = {
  red: '#ff0000',
  defaultCustomBackground: '#1d2638',
};
const CSS_VARIABLES = {
  themeAccent: '--theme-accent',
  themeMain: '--theme-main',
  main: 'var(--main)',
  surface: '--surface',
  accentContrast: '--accent-contrast',
  mainColor: '--main',
};
const EXPECTED = {
  navigationLinks: [URLS.blog, URLS.siteTools],
  themeAccentStyle: `${CSS_VARIABLES.themeAccent}: ${COLORS.red}`,
  themeMainStyle: `${CSS_VARIABLES.themeMain}: ${COLORS.red}`,
  mainColorStyle: CSS_VARIABLES.main,
  exportedSurface: `${CSS_VARIABLES.surface}: ${COLORS.defaultCustomBackground};`,
  exportedAccentContrast: `${CSS_VARIABLES.accentContrast}: ${COLORS.defaultCustomBackground};`,
  exportedMain: `${CSS_VARIABLES.mainColor}: ${COLORS.red};`,
};
const COUNTS = {
  themeColors: THEME_COLOR_LABELS.length,
  exportSwatches: 10,
  singleCssField: 1,
};

test(TEST_NAMES.home, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.englishHome);
  render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <AppHeader />
        <App />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );
  expect(screen.getByText(TEXT.projectTitle)).toBeDefined();
  expect(screen.getByText(TEXT.englishHomeTitle)).toBeDefined();
  expect(screen.getByText(TEXT.englishHomeDescription)).toBeDefined();
  expect(screen.getByText(TEXT.englishOtherProjects)).toBeDefined();
  const blogDescription = screen.getByText(TEXT.englishBlogDescription);
  expect(blogDescription.closest(SELECTORS.anchor)?.getAttribute(ATTRIBUTES.href)).toBe(URLS.blog);
});

test(TEST_NAMES.languageSwitch, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.dutchHome);
  render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <AppHeader />
        <App />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  fireEvent.click(screen.getByRole(ROLES.button, { name: TEXT.languageSwitchDutch }));
  fireEvent.click(screen.getByRole(ROLES.option, { name: TEXT.dutchEnglishOption }));

  expect(screen.getByText(TEXT.englishHomeTitle)).toBeDefined();
  expect(screen.getByText(TEXT.englishHomeDescription)).toBeDefined();
  expect(screen.getByText(TEXT.englishOtherProjects)).toBeDefined();
  expect(screen.getByText(TEXT.gameDevelopment)).toBeDefined();
  expect(document.documentElement.lang).toBe(TEXT.englishDocumentLanguage);
});

test(TEST_NAMES.theme, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.englishHome);
  const { container } = render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <AppHeader />
        <SiteToolsPage />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  const navLinks = Array.from(container.querySelectorAll(SELECTORS.navigationLinks));
  expect(navLinks.map((link) => link.getAttribute(ATTRIBUTES.href))).toEqual(
    EXPECTED.navigationLinks,
  );
  fireEvent.click(screen.getByRole(ROLES.button, { name: TEXT.darkThemeButton }));
  fireEvent.click(screen.getByRole(ROLES.option, { name: TEXT.customThemeOption }));

  const app = container.querySelector(SELECTORS.customThemeApp);
  expect(app).not.toBeNull();

  fireEvent.change(screen.getByLabelText(TEXT.accent), { target: { value: COLORS.red } });
  expect(app?.getAttribute(ATTRIBUTES.style)).toContain(EXPECTED.themeAccentStyle);
});

test(TEST_NAMES.preview, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.englishHome);
  const { container } = render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <SiteToolsPage />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  fireEvent.change(screen.getByLabelText(TEXT.mainColor), { target: { value: COLORS.red } });

  const app = container.querySelector(SELECTORS.customThemeApp);
  expect(app).not.toBeNull();
  expect(app?.getAttribute(ATTRIBUTES.style)).toContain(EXPECTED.themeMainStyle);
  expect(screen.getByLabelText(TEXT.mainColor).getAttribute(ATTRIBUTES.style)).toContain(
    EXPECTED.mainColorStyle,
  );
});

test(TEST_NAMES.colorControls, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.englishHome);
  render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <SiteToolsPage />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  const colorControls = screen.getAllByLabelText(THEME_COLOR_LABEL_PATTERN);
  expect(colorControls).toHaveLength(COUNTS.themeColors);
  colorControls.forEach((control) => {
    expect(control.getAttribute(ATTRIBUTES.type)).toBe(HTML_INPUT_TYPES.color);
  });
});

test(TEST_NAMES.export, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.englishHome);
  render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <SiteToolsPage />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  Object.defineProperty(HTMLDialogElement.prototype, DIALOG_METHODS.show, {
    configurable: true,
    value() {
      this.open = true;
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, DIALOG_METHODS.close, {
    configurable: true,
    value() {
      this.open = false;
    },
  });
  const exportButton = screen.getByRole(ROLES.button, { name: TEXT.themeExportButton });
  const errorLabel = screen.getByText(TEXT.themeErrorLabel);
  expect(exportButton.parentElement).toBe(errorLabel.parentElement?.parentElement);
  fireEvent.click(exportButton);

  const exportField = screen.getByRole(ROLES.textbox, { name: TEXT.themeCss });
  expect(exportField.getAttribute(ATTRIBUTES.readOnly)).toBe(ATTRIBUTE_VALUES.enabled);
  expect(exportField.textContent).toContain(EXPECTED.exportedSurface);
  expect(exportField.textContent).toContain(EXPECTED.exportedAccentContrast);
  expect(screen.getAllByLabelText(TEXT.themeCss)).toHaveLength(COUNTS.singleCssField);
  expect(exportField.querySelectorAll(SELECTORS.hiddenExportContent)).toHaveLength(
    COUNTS.exportSwatches,
  );

  fireEvent.change(screen.getByLabelText(TEXT.mainColor), { target: { value: COLORS.red } });
  expect(exportField.textContent).toContain(EXPECTED.exportedMain);
  fireEvent.click(screen.getByRole(ROLES.button, { name: TEXT.close }));
  expect(screen.queryByRole(ROLES.dialog)).toBeNull();
});

test(TEST_NAMES.notFound, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, URLS.dutchHome);
  render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <AppHeader />
        <Page404 />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  expect(screen.getByRole(ROLES.heading, { name: TEXT.dutchNotFoundTitle })).toBeDefined();
  expect(screen.getByText(TEXT.dutchNotFoundDescription)).toBeDefined();
  expect(
    screen.getByRole(ROLES.link, { name: TEXT.dutchHomeLink }).getAttribute(ATTRIBUTES.href),
  ).toBe(URLS.home);

  fireEvent.click(screen.getByRole(ROLES.button, { name: TEXT.languageSwitchDutch }));
  fireEvent.click(screen.getByRole(ROLES.option, { name: TEXT.dutchEnglishOption }));

  expect(screen.getByRole(ROLES.heading, { name: TEXT.englishNotFoundTitle })).toBeDefined();
  expect(
    screen.getByRole(ROLES.link, { name: TEXT.englishHomeLink }).getAttribute(ATTRIBUTES.href),
  ).toBe(URLS.home);
});
