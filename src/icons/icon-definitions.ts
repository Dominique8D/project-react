export type IconShape =
  | {
      id: string;
      type: 'path';
      d: string;
      offsetX: number;
      offsetY: number;
    }
  | {
      id: string;
      type: 'circle';
      cx: number;
      cy: number;
      r: number;
      offsetX: number;
      offsetY: number;
    }
  | {
      id: string;
      type: 'rect';
      x: number;
      y: number;
      width: number;
      height: number;
      offsetX: number;
      offsetY: number;
    };

export type IconPreset = {
  id: string;
  nameKey:
    | 'customIconsNameClose'
    | 'customIconsNameExport'
    | 'customIconsNamePalette'
    | 'customIconsNameSun'
    | 'customIconsNameMoon';
  shapes: IconShape[];
};

export const ICON_PRESETS: IconPreset[] = [
  {
    id: 'close',
    nameKey: 'customIconsNameClose',
    shapes: [{ id: 'shape-1', type: 'path', d: 'm18 6-12 12M6 6l12 12', offsetX: 0, offsetY: 0 }],
  },
  {
    id: 'export',
    nameKey: 'customIconsNameExport',
    shapes: [
      { id: 'shape-1', type: 'path', d: 'M14 4h6v6', offsetX: 0, offsetY: 0 },
      { id: 'shape-2', type: 'path', d: 'm20 4-9 9', offsetX: 0, offsetY: 0 },
      { id: 'shape-3', type: 'path', d: 'M18 13v6H5V6h6', offsetX: 0, offsetY: 0 },
    ],
  },
  {
    id: 'palette',
    nameKey: 'customIconsNamePalette',
    shapes: [
      {
        id: 'shape-1',
        type: 'path',
        d: 'M12 3a9 9 0 1 0 0 18h1.2a1.8 1.8 0 0 0 1.2-3.1 1.8 1.8 0 0 1 1.2-3.1H17a4 4 0 0 0 4-4c0-4.3-4-7.8-9-7.8Z',
        offsetX: 0,
        offsetY: 0,
      },
      { id: 'shape-2', type: 'circle', cx: 7.5, cy: 10, r: 0.8, offsetX: 0, offsetY: 0 },
      { id: 'shape-3', type: 'circle', cx: 10.5, cy: 7, r: 0.8, offsetX: 0, offsetY: 0 },
      { id: 'shape-4', type: 'circle', cx: 15, cy: 7.5, r: 0.8, offsetX: 0, offsetY: 0 },
    ],
  },
  {
    id: 'sun',
    nameKey: 'customIconsNameSun',
    shapes: [
      { id: 'shape-1', type: 'circle', cx: 12, cy: 12, r: 4, offsetX: 0, offsetY: 0 },
      {
        id: 'shape-2',
        type: 'path',
        d: 'M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42',
        offsetX: 0,
        offsetY: 0,
      },
    ],
  },
  {
    id: 'moon',
    nameKey: 'customIconsNameMoon',
    shapes: [
      {
        id: 'shape-1',
        type: 'path',
        d: 'M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z',
        offsetX: 0,
        offsetY: 0,
      },
    ],
  },
];
