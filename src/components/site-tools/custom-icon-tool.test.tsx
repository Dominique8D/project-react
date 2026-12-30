import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { LanguageProvider } from '../../context/language-context';
import '../../i18n';
import { ThemeProviderWrapper } from '../../providers/theme-provider-wrapper';
import CustomIconTool from './custom-icon-tool';

const TEST_NAME = 'edits, draws, exports, and discards icon changes when the editor closes';
const TEST_URL = '/?lang=gb';
const HISTORY = {
  state: null,
  title: '',
};
const DOM_APIS = {
  pointerEvent: 'PointerEvent',
  showModal: 'showModal',
  close: 'close',
};
const DOM_EVENTS = {
  close: 'close',
};
const ROLES = {
  button: 'button',
  group: 'group',
  textbox: 'textbox',
};
const POINTERS = {
  freehand: {
    id: 1,
    start: { x: 2, y: 3 },
    end: { x: 10, y: 12 },
  },
  square: {
    id: 2,
    start: { x: 2, y: 3 },
    end: { x: 10, y: 12 },
  },
  line: {
    id: 3,
    start: { x: 1, y: 1 },
    end: { x: 5, y: 5 },
  },
};
const EDITED_ICON_NAME = 'Edited icon';
const STRINGS = {
  openEditor: 'Open the icon editor',
  warning:
    'Warning: closing the editor discards all changes. Export any icons you want to keep first.',
  iconNameLabel: 'Icon name',
  drawFreehand: 'Draw freehand',
  canvasLabel: `Drawing and editing area: ${EDITED_ICON_NAME}`,
  square: 'Square',
  line: 'Line',
  deleteIcon: 'Delete icon',
  exportIcon: 'Export this icon',
  svgExportLabel: 'SVG code for this icon',
  backToEditor: 'Back to the editor',
  exportAll: 'Export all icons',
  jsonExportLabel: 'JSON containing all icons',
  close: 'Close',
  initialIconName: 'Close',
};
const SVG_FRAGMENTS = {
  freehand: '<path d="M2 3 L10 12" />',
  square: '<rect x="2" y="3" width="8" height="8" />',
  line: '<path d="M1 1 L5 5" />',
};

test(TEST_NAME, () => {
  window.history.replaceState(HISTORY.state, HISTORY.title, TEST_URL);
  if (!window.PointerEvent) {
    Object.defineProperty(window, DOM_APIS.pointerEvent, {
      configurable: true,
      value: MouseEvent,
    });
  }
  Object.defineProperty(HTMLDialogElement.prototype, DOM_APIS.showModal, {
    configurable: true,
    value() {
      this.open = true;
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, DOM_APIS.close, {
    configurable: true,
    value() {
      this.open = false;
      this.dispatchEvent(new Event(DOM_EVENTS.close));
    },
  });

  render(
    <LanguageProvider>
      <ThemeProviderWrapper>
        <CustomIconTool />
      </ThemeProviderWrapper>
    </LanguageProvider>,
  );

  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.openEditor }));
  expect(screen.getByText(STRINGS.warning)).toBeDefined();
  fireEvent.change(screen.getByLabelText(STRINGS.iconNameLabel), {
    target: { value: EDITED_ICON_NAME },
  });
  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.drawFreehand }));

  const canvas = screen.getByRole(ROLES.group, { name: STRINGS.canvasLabel });
  fireEvent.pointerDown(canvas, {
    pointerId: POINTERS.freehand.id,
    clientX: POINTERS.freehand.start.x,
    clientY: POINTERS.freehand.start.y,
  });
  fireEvent.pointerMove(canvas, {
    pointerId: POINTERS.freehand.id,
    clientX: POINTERS.freehand.end.x,
    clientY: POINTERS.freehand.end.y,
  });
  fireEvent.pointerUp(canvas, {
    pointerId: POINTERS.freehand.id,
    clientX: POINTERS.freehand.end.x,
    clientY: POINTERS.freehand.end.y,
  });
  expect(
    screen.getByRole(ROLES.button, { name: STRINGS.drawFreehand, pressed: true }),
  ).toBeDefined();

  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.square }));
  fireEvent.pointerDown(canvas, {
    pointerId: POINTERS.square.id,
    clientX: POINTERS.square.start.x,
    clientY: POINTERS.square.start.y,
  });
  fireEvent.pointerMove(canvas, {
    pointerId: POINTERS.square.id,
    clientX: POINTERS.square.end.x,
    clientY: POINTERS.square.end.y,
  });
  fireEvent.pointerUp(canvas, {
    pointerId: POINTERS.square.id,
    clientX: POINTERS.square.end.x,
    clientY: POINTERS.square.end.y,
  });
  expect(screen.getByRole(ROLES.button, { name: STRINGS.square, pressed: true })).toBeDefined();

  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.line }));
  fireEvent.pointerDown(canvas, {
    pointerId: POINTERS.line.id,
    clientX: POINTERS.line.start.x,
    clientY: POINTERS.line.start.y,
  });
  fireEvent.pointerMove(canvas, {
    pointerId: POINTERS.line.id,
    clientX: POINTERS.line.end.x,
    clientY: POINTERS.line.end.y,
  });
  fireEvent.pointerUp(canvas, {
    pointerId: POINTERS.line.id,
    clientX: POINTERS.line.end.x,
    clientY: POINTERS.line.end.y,
  });
  expect(screen.getByRole(ROLES.button, { name: STRINGS.line, pressed: true })).toBeDefined();
  expect(screen.queryByRole(ROLES.button, { name: STRINGS.deleteIcon })).toBeNull();

  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.exportIcon }));
  const singleExport = screen.getByRole(ROLES.textbox, {
    name: STRINGS.svgExportLabel,
  }) as HTMLTextAreaElement;
  expect(singleExport.value).toContain(SVG_FRAGMENTS.square);
  expect(singleExport.value).toContain(SVG_FRAGMENTS.line);

  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.backToEditor }));
  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.exportAll }));
  const exportField = screen.getByRole(ROLES.textbox, {
    name: STRINGS.jsonExportLabel,
  }) as HTMLTextAreaElement;
  const exportedIcons = JSON.parse(exportField.value) as { name: string; svg: string }[];
  expect(exportedIcons).toHaveLength(5);
  expect(exportedIcons[0].name).toBe(EDITED_ICON_NAME);
  expect(exportedIcons[0].svg).toContain(SVG_FRAGMENTS.freehand);

  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.backToEditor }));
  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.close, exact: true }));
  fireEvent.click(screen.getByRole(ROLES.button, { name: STRINGS.openEditor }));
  expect((screen.getByLabelText(STRINGS.iconNameLabel) as HTMLInputElement).value).toBe(
    STRINGS.initialIconName,
  );
});
