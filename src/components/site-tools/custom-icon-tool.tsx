import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import useLangTranslation from '../../custom-hooks/use-lang-translation';
import CloseIcon from '../../icons/close-icon';
import { ICON_PRESETS, type IconShape } from '../../icons/icon-definitions';
import IconSvg from '../../icons/icon-svg';
import type { EditableIcon } from './icon-tool-utils';
import { serializeIconCollection, serializeIconSvg } from './icon-tool-utils';
import ToolPanel from './tool-panel';
import panelStyles from './tool-panel.module.css';
import styles from './custom-icon-tool.module.css';

type Point = { x: number; y: number };
type EditorTool = 'select' | 'draw' | 'circle' | 'square' | 'line';
type EditorView = 'edit' | 'export-all' | 'export-current';
type NewIconShape =
  | { type: 'path'; d: string; offsetX: number; offsetY: number }
  | {
      type: 'circle';
      cx: number;
      cy: number;
      r: number;
      offsetX: number;
      offsetY: number;
    }
  | {
      type: 'rect';
      x: number;
      y: number;
      width: number;
      height: number;
      offsetX: number;
      offsetY: number;
    };
type Gesture =
  | { type: 'move'; shapeId: string; start: Point; offsetX: number; offsetY: number }
  | { type: 'draw'; points: Point[] }
  | { type: 'line'; points: Point[] }
  | { type: 'circle' | 'square'; start: Point; current: Point };

const clamp = (value: number) => Math.min(24, Math.max(0, value));

const pointOnCanvas = (clientX: number, clientY: number, canvas: SVGSVGElement): Point => {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: clamp(bounds.width ? ((clientX - bounds.left) / bounds.width) * 24 : clientX),
    y: clamp(bounds.height ? ((clientY - bounds.top) / bounds.height) * 24 : clientY),
  };
};

const formatNumber = (value: number) => Number(value.toFixed(2)).toString();

const pathFromPoints = (points: Point[]) =>
  points
    .map(({ x, y }, index) => `${index ? 'L' : 'M'}${formatNumber(x)} ${formatNumber(y)}`)
    .join(' ');

const renderShape = (shape: IconShape) => (
  <g
    key={shape.id}
    transform={
      shape.offsetX || shape.offsetY ? `translate(${shape.offsetX} ${shape.offsetY})` : undefined
    }
  >
    {shape.type === 'path' ? (
      <path d={shape.d} />
    ) : shape.type === 'circle' ? (
      <circle cx={shape.cx} cy={shape.cy} r={shape.r} />
    ) : (
      <rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} />
    )}
  </g>
);

const CustomIconTool = () => {
  const { t } = useLangTranslation('siteTools');
  const [icons, setIcons] = useState<EditableIcon[]>([]);
  const [selectedIconId, setSelectedIconId] = useState('');
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [currentTool, setCurrentTool] = useState<EditorTool>('select');
  const [view, setView] = useState<EditorView>('edit');
  const [gesture, setGesture] = useState<Gesture | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<SVGSVGElement>(null);
  const nextIdRef = useRef(1);

  const selectedIcon = icons.find((icon) => icon.id === selectedIconId);
  const selectedShapeIndex =
    selectedIcon?.shapes.findIndex((shape) => shape.id === selectedShapeId) ?? -1;

  const makeInitialIcons = (): EditableIcon[] =>
    ICON_PRESETS.map((preset) => ({
      id: preset.id,
      name: t(preset.nameKey),
      shapes: preset.shapes.map((shape) => ({ ...shape })),
    }));

  const openEditor = () => {
    const initialIcons = makeInitialIcons();
    setIcons(initialIcons);
    setSelectedIconId(initialIcons[0]?.id ?? '');
    setSelectedShapeId(null);
    setCurrentTool('select');
    setView('edit');
    setGesture(null);
    nextIdRef.current = 1;
    setIsEditorOpen(true);
  };

  const discardChanges = () => {
    setIsEditorOpen(false);
    setIcons([]);
    setSelectedIconId('');
    setSelectedShapeId(null);
    setCurrentTool('select');
    setView('edit');
    setGesture(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isEditorOpen && dialog && !dialog.open) dialog.showModal();
    if (!isEditorOpen && dialog?.open) dialog.close();
  }, [isEditorOpen]);

  const updateSelectedIcon = (update: (icon: EditableIcon) => EditableIcon) => {
    setIcons((currentIcons) =>
      currentIcons.map((icon) => (icon.id === selectedIconId ? update(icon) : icon)),
    );
  };

  const updateShape = (shapeId: string, update: (shape: IconShape) => IconShape) => {
    updateSelectedIcon((icon) => ({
      ...icon,
      shapes: icon.shapes.map((shape) => (shape.id === shapeId ? update(shape) : shape)),
    }));
  };

  const addShape = (shape: NewIconShape) => {
    const id = `drawn-shape-${nextIdRef.current++}`;
    updateSelectedIcon((icon) => ({
      ...icon,
      shapes: [...icon.shapes, { ...shape, id }],
    }));
    setSelectedShapeId(id);
  };

  const removeShape = (shapeId: string) => {
    updateSelectedIcon((icon) => ({
      ...icon,
      shapes: icon.shapes.filter((shape) => shape.id !== shapeId),
    }));
    setSelectedShapeId(null);
    setGesture(null);
  };

  const addIcon = () => {
    const id = `new-icon-${nextIdRef.current++}`;
    const newIcon: EditableIcon = { id, name: t('customIconsAdd'), shapes: [] };
    setIcons((currentIcons) => [...currentIcons, newIcon]);
    setSelectedIconId(id);
    setSelectedShapeId(null);
  };

  const beginShapeInteraction = (event: ReactPointerEvent<SVGGElement>, shape: IconShape) => {
    if (currentTool !== 'select') return;
    event.preventDefault();
    event.stopPropagation();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const point = pointOnCanvas(event.clientX, event.clientY, canvas);
    setSelectedShapeId(shape.id);
    setGesture({
      type: 'move',
      shapeId: shape.id,
      start: point,
      offsetX: shape.offsetX,
      offsetY: shape.offsetY,
    });
    canvas.setPointerCapture?.(event.pointerId);
  };

  const handleCanvasPointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!selectedIcon || currentTool === 'select') {
      setSelectedShapeId(null);
      setGesture(null);
      return;
    }

    event.preventDefault();
    const point = pointOnCanvas(event.clientX, event.clientY, event.currentTarget);
    if (currentTool === 'draw' || currentTool === 'line') {
      setGesture({ type: currentTool, points: [point] });
    } else {
      setGesture({ type: currentTool, start: point, current: point });
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handleCanvasPointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!gesture) return;
    const point = pointOnCanvas(event.clientX, event.clientY, event.currentTarget);

    if (gesture.type === 'move') {
      updateShape(gesture.shapeId, (shape) => ({
        ...shape,
        offsetX: gesture.offsetX + point.x - gesture.start.x,
        offsetY: gesture.offsetY + point.y - gesture.start.y,
      }));
      return;
    }

    if (gesture.type === 'draw') {
      setGesture({ type: 'draw', points: [...gesture.points, point] });
    } else if (gesture.type === 'line') {
      setGesture({ type: 'line', points: [gesture.points[0], point] });
    } else {
      setGesture({ ...gesture, current: point });
    }
  };

  const handleCanvasPointerUp = () => {
    if ((gesture?.type === 'draw' || gesture?.type === 'line') && gesture.points.length > 1) {
      addShape({
        type: 'path',
        d: pathFromPoints(gesture.points),
        offsetX: 0,
        offsetY: 0,
      });
    } else if (gesture?.type === 'circle') {
      const dx = gesture.current.x - gesture.start.x;
      const dy = gesture.current.y - gesture.start.y;
      const radius = Math.hypot(dx, dy);
      if (radius > 0.2) {
        addShape({
          type: 'circle',
          cx: gesture.start.x,
          cy: gesture.start.y,
          r: radius,
          offsetX: 0,
          offsetY: 0,
        });
      }
    } else if (gesture?.type === 'square') {
      const width = Math.abs(gesture.current.x - gesture.start.x);
      const height = Math.abs(gesture.current.y - gesture.start.y);
      const side = Math.min(width, height);
      if (side > 0.2) {
        addShape({
          type: 'rect',
          x: Math.min(gesture.start.x, gesture.current.x),
          y: Math.min(gesture.start.y, gesture.current.y),
          width: side,
          height: side,
          offsetX: 0,
          offsetY: 0,
        });
      }
    }
    setGesture(null);
  };

  const handleShapeKeyDown = (event: KeyboardEvent<SVGGElement>, shape: IconShape) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedShapeId(shape.id);
      return;
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      removeShape(shape.id);
      return;
    }

    const movement: Record<string, Point> = {
      ArrowUp: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
    };
    const delta = movement[event.key];
    if (delta) {
      event.preventDefault();
      setSelectedShapeId(shape.id);
      updateShape(shape.id, (currentShape) => ({
        ...currentShape,
        offsetX: currentShape.offsetX + delta.x * (event.shiftKey ? 2 : 0.5),
        offsetY: currentShape.offsetY + delta.y * (event.shiftKey ? 2 : 0.5),
      }));
    }
  };

  const createIcon = (icon: EditableIcon) => (
    <svg
      className={styles.preview}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth='var(--icon-stroke-width)'
      aria-hidden='true'
    >
      {icon.shapes.map(renderShape)}
    </svg>
  );

  return (
    <ToolPanel title={t('customIconsTitle')}>
      <p className={panelStyles.description}>{t('customIconsDescription')}</p>
      <div className={styles.gallery}>
        {ICON_PRESETS.map((preset) => (
          <div className={styles.galleryItem} key={preset.id}>
            <IconSvg shapes={preset.shapes} />
            <span>{t(preset.nameKey)}</span>
          </div>
        ))}
      </div>
      <button className={styles.openButton} type='button' onClick={openEditor}>
        {t('customIconsOpenEditor')}
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby='custom-icons-dialog-title'
        onCancel={discardChanges}
        onClose={() => {
          if (isEditorOpen) discardChanges();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) discardChanges();
        }}
      >
        <header className={styles.dialogHeader}>
          <h2 id='custom-icons-dialog-title'>
            {view === 'edit'
              ? t('customIconsEditorTitle')
              : view === 'export-all'
                ? t('customIconsExport')
                : t('customIconsExportIcon')}
          </h2>
          <button
            className={styles.closeButton}
            type='button'
            onClick={discardChanges}
            aria-label={t('customIconsClose')}
          >
            <CloseIcon />
          </button>
        </header>
        <p className={styles.warning} role='note'>
          {t('customIconsWarning')}
        </p>
        {view === 'edit' ? (
          <div className={styles.editor}>
            <aside className={styles.iconList} aria-label={t('customIconsTitle')}>
              <button className={styles.actionButton} type='button' onClick={addIcon}>
                {t('customIconsAdd')}
              </button>
              {icons.map((icon) => (
                <button
                  className={styles.iconChoice}
                  type='button'
                  key={icon.id}
                  aria-pressed={icon.id === selectedIconId}
                  onClick={() => {
                    setSelectedIconId(icon.id);
                    setSelectedShapeId(null);
                  }}
                >
                  {createIcon(icon)}
                  <span>{icon.name}</span>
                </button>
              ))}
            </aside>
            {selectedIcon ? (
              <section className={styles.editArea}>
                <label className={styles.nameControl}>
                  <span>{t('customIconsNameLabel')}</span>
                  <input
                    type='text'
                    value={selectedIcon.name}
                    onChange={(event) => {
                      const name = event.currentTarget.value;
                      updateSelectedIcon((icon) => ({ ...icon, name }));
                    }}
                  />
                </label>
                <div
                  className={styles.toolbar}
                  role='group'
                  aria-label={t('customIconsCanvasLabel')}
                >
                  <button
                    className={styles.actionButton}
                    type='button'
                    aria-pressed={currentTool === 'select'}
                    onClick={() => setCurrentTool('select')}
                  >
                    {t('customIconsToolSelect')}
                  </button>
                  <button
                    className={styles.actionButton}
                    type='button'
                    aria-pressed={currentTool === 'draw'}
                    onClick={() => setCurrentTool('draw')}
                  >
                    {t('customIconsToolDraw')}
                  </button>
                  <button
                    className={styles.actionButton}
                    type='button'
                    aria-pressed={currentTool === 'circle'}
                    onClick={() => setCurrentTool('circle')}
                  >
                    {t('customIconsToolCircle')}
                  </button>
                  <button
                    className={styles.actionButton}
                    type='button'
                    aria-pressed={currentTool === 'square'}
                    onClick={() => setCurrentTool('square')}
                  >
                    {t('customIconsToolSquare')}
                  </button>
                  <button
                    className={styles.actionButton}
                    type='button'
                    aria-pressed={currentTool === 'line'}
                    onClick={() => setCurrentTool('line')}
                  >
                    {t('customIconsToolLine')}
                  </button>
                </div>
                <p className={styles.help}>{t('customIconsDrawHelp')}</p>
                <svg
                  ref={canvasRef}
                  className={styles.canvas}
                  viewBox='0 0 24 24'
                  role='group'
                  aria-label={`${t('customIconsCanvasLabel')}: ${selectedIcon.name}`}
                  fill='none'
                  stroke='currentColor'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='var(--icon-stroke-width)'
                  onPointerDown={handleCanvasPointerDown}
                  onPointerMove={handleCanvasPointerMove}
                  onPointerUp={handleCanvasPointerUp}
                  onPointerCancel={() => setGesture(null)}
                >
                  {selectedIcon.shapes.map((shape, index) => (
                    <g
                      key={shape.id}
                      transform={
                        shape.offsetX || shape.offsetY
                          ? `translate(${shape.offsetX} ${shape.offsetY})`
                          : undefined
                      }
                      className={styles.shape}
                      data-selected={shape.id === selectedShapeId}
                      role='button'
                      aria-label={`${t('customIconsShapeLabel')} ${index + 1}`}
                      aria-pressed={shape.id === selectedShapeId}
                      tabIndex={0}
                      onPointerDown={(event) => beginShapeInteraction(event, shape)}
                      onKeyDown={(event) => handleShapeKeyDown(event, shape)}
                    >
                      {shape.type === 'path' ? (
                        <path d={shape.d} />
                      ) : shape.type === 'circle' ? (
                        <circle cx={shape.cx} cy={shape.cy} r={shape.r} />
                      ) : (
                        <rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} />
                      )}
                    </g>
                  ))}
                  {(gesture?.type === 'draw' || gesture?.type === 'line') &&
                    gesture.points.length > 1 && (
                      <path d={pathFromPoints(gesture.points)} aria-hidden='true' />
                    )}
                  {gesture?.type === 'circle' && (
                    <circle
                      cx={gesture.start.x}
                      cy={gesture.start.y}
                      r={Math.hypot(
                        gesture.current.x - gesture.start.x,
                        gesture.current.y - gesture.start.y,
                      )}
                      aria-hidden='true'
                    />
                  )}
                  {gesture?.type === 'square' && (
                    <rect
                      x={Math.min(gesture.start.x, gesture.current.x)}
                      y={Math.min(gesture.start.y, gesture.current.y)}
                      width={Math.min(
                        Math.abs(gesture.current.x - gesture.start.x),
                        Math.abs(gesture.current.y - gesture.start.y),
                      )}
                      height={Math.min(
                        Math.abs(gesture.current.x - gesture.start.x),
                        Math.abs(gesture.current.y - gesture.start.y),
                      )}
                      aria-hidden='true'
                    />
                  )}
                </svg>
                {selectedIcon.shapes.length === 0 && (
                  <p className={styles.help}>{t('customIconsNoShapes')}</p>
                )}
                <div className={styles.iconActions}>
                  <button
                    className={styles.actionButton}
                    type='button'
                    disabled={selectedShapeIndex < 0}
                    onClick={() => selectedShapeId && removeShape(selectedShapeId)}
                  >
                    {t('customIconsDeleteShape')}
                  </button>
                  <button
                    className={styles.actionButton}
                    type='button'
                    onClick={() => setView('export-current')}
                  >
                    {t('customIconsExportIcon')}
                  </button>
                  <button
                    className={styles.actionButton}
                    type='button'
                    onClick={() => setView('export-all')}
                  >
                    {t('customIconsExport')}
                  </button>
                </div>
              </section>
            ) : (
              <div className={styles.emptyState}>
                <p>{t('customIconsNoShapes')}</p>
                <button className={styles.actionButton} type='button' onClick={addIcon}>
                  {t('customIconsAdd')}
                </button>
              </div>
            )}
          </div>
        ) : (
          <section className={styles.exportArea}>
            <label htmlFor='custom-icons-export'>
              {view === 'export-all'
                ? t('customIconsExportLabel')
                : t('customIconsExportIconLabel')}
            </label>
            <textarea
              id='custom-icons-export'
              className={styles.exportField}
              aria-label={
                view === 'export-all'
                  ? t('customIconsExportLabel')
                  : t('customIconsExportIconLabel')
              }
              value={
                view === 'export-all'
                  ? serializeIconCollection(icons)
                  : selectedIcon
                    ? serializeIconSvg(selectedIcon)
                    : ''
              }
              readOnly
              spellCheck={false}
            />
            <button className={styles.actionButton} type='button' onClick={() => setView('edit')}>
              {t('customIconsBack')}
            </button>
          </section>
        )}
      </dialog>
    </ToolPanel>
  );
};

export default CustomIconTool;
