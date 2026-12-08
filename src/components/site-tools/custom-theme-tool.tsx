import { useEffect, useRef, useState } from 'react';
import useLangTranslation from '../../custom-hooks/use-lang-translation';
import { CUSTOM, useThemeProvider } from '../../providers/theme-provider-wrapper';
import type { CustomThemeKey } from '../../providers/theme-provider-wrapper';
import CloseIcon from '../../icons/close-icon';
import ExportIcon from '../../icons/export-icon';
import ToolPanel from './tool-panel';
import panelStyles from './tool-panel.module.css';
import styles from './custom-theme-tool.module.css';

const COLOR_CONTROLS: { key: CustomThemeKey; labelKey: string; colorToken: string }[] = [
  { key: 'background', labelKey: 'themeBackground', colorToken: '--surface' },
  { key: 'surfaceRaised', labelKey: 'themeSurfaceRaised', colorToken: '--surface-raised' },
  { key: 'text', labelKey: 'themeText', colorToken: '--text' },
  { key: 'muted', labelKey: 'themeMuted', colorToken: '--muted' },
  { key: 'border', labelKey: 'themeBorders', colorToken: '--border' },
  { key: 'main', labelKey: 'themeMain', colorToken: '--main' },
  { key: 'accent', labelKey: 'themeAccent', colorToken: '--accent' },
  { key: 'green', labelKey: 'themeSuccess', colorToken: '--accent-green' },
  { key: 'error', labelKey: 'themeErrors', colorToken: '--error' },
];

const CustomThemeTool = () => {
  const { t } = useLangTranslation('common');
  const { customTheme, setCustomThemeColor, setMode } = useThemeProvider();
  const [isExportOpen, setIsExportOpen] = useState(false);
  const exportDialogRef = useRef<HTMLDialogElement>(null);
  const exportLines = [
    { text: ".app[data-theme='custom'] {" },
    { text: '  color-scheme: dark;' },
    ...COLOR_CONTROLS.map(({ key, colorToken }) => ({
      property: colorToken,
      color: customTheme[key],
    })),
    { property: '--accent-contrast', color: customTheme.background },
    { text: '}' },
  ];

  useEffect(() => {
    const dialog = exportDialogRef.current;
    if (isExportOpen && dialog && !dialog.open) dialog.showModal();
    if (!isExportOpen && dialog?.open) dialog.close();
  }, [isExportOpen]);

  return (
    <ToolPanel title={t('customThemeTitle')}>
      <p className={panelStyles.description}>{t('customThemeDescription')}</p>
      <div className={styles.controls}>
        {COLOR_CONTROLS.map(({ key, labelKey, colorToken }) => {
          const id = `theme-${key}`;
          const value = customTheme[key];

          return (
            <div className={styles.control} key={key}>
              <label htmlFor={id}>{t(labelKey)}</label>
              <div className={styles.range}>
                <input
                  id={id}
                  type='color'
                  value={value}
                  style={{ accentColor: `var(${colorToken})` }}
                  onChange={(event) => {
                    setCustomThemeColor(key, event.currentTarget.value);
                    setMode(CUSTOM);
                  }}
                />
                <span
                  className={styles.preview}
                  data-color-preview={key}
                  style={{ backgroundColor: `var(${colorToken})` }}
                  aria-hidden='true'
                />
                <output htmlFor={id}>{value}</output>
              </div>
            </div>
          );
        })}
        <button
          className={styles.exportButton}
          type='button'
          onClick={() => setIsExportOpen(true)}
        >
          <ExportIcon />
          {t('customThemeExportButton')}
        </button>
      </div>
      <dialog
        ref={exportDialogRef}
        className={styles.dialog}
        aria-labelledby='custom-theme-export-title'
        onCancel={() => setIsExportOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsExportOpen(false);
        }}
      >
        <header className={styles.dialogHeader}>
          <h2 id='custom-theme-export-title'>{t('customThemeExportTitle')}</h2>
          <button
            className={styles.closeButton}
            type='button'
            onClick={() => setIsExportOpen(false)}
            aria-label={t('customThemeExportClose')}
          >
            <CloseIcon />
          </button>
        </header>
        <pre
          id='custom-theme-export'
          className={styles.exportText}
          role='textbox'
          aria-label={t('customThemeExportLabel')}
          aria-readonly='true'
          tabIndex={0}
        >
          <code>
            {exportLines.map((line) => (
              <span
                className={styles.exportLine}
                key={'text' in line ? line.text : line.property}
              >
                {'text' in line ? (
                  line.text
                ) : (
                  <>
                    {`  ${line.property}: `}
                    <span
                      className={styles.colorSwatch}
                      style={{ backgroundColor: line.color }}
                      aria-hidden='true'
                    />
                    {`${line.color};`}
                  </>
                )}
              </span>
            ))}
          </code>
        </pre>
      </dialog>
    </ToolPanel>
  );
};

export default CustomThemeTool;
