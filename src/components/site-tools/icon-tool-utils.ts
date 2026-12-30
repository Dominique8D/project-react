import type { IconShape } from '../../icons/icon-definitions';

export type EditableIcon = {
  id: string;
  name: string;
  shapes: IconShape[];
};

const formatNumber = (value: number) => Number(value.toFixed(2)).toString();

const escapeXmlAttribute = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const serializeShape = (shape: IconShape) => {
  const transform =
    shape.offsetX || shape.offsetY
      ? ` transform="translate(${formatNumber(shape.offsetX)} ${formatNumber(shape.offsetY)})"`
      : '';

  if (shape.type === 'path') {
    return `<path d="${escapeXmlAttribute(shape.d)}"${transform} />`;
  }

  if (shape.type === 'circle') {
    return `<circle cx="${formatNumber(shape.cx)}" cy="${formatNumber(shape.cy)}" r="${formatNumber(
      shape.r,
    )}"${transform} />`;
  }

  return `<rect x="${formatNumber(shape.x)}" y="${formatNumber(shape.y)}" width="${formatNumber(
    shape.width,
  )}" height="${formatNumber(shape.height)}"${transform} />`;
};

export const serializeIconSvg = (icon: Pick<EditableIcon, 'shapes'>) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75">${icon.shapes
    .map(serializeShape)
    .join('')}</svg>`;

export const serializeIconCollection = (icons: EditableIcon[]) =>
  JSON.stringify(
    icons.map(({ name, ...icon }) => ({ name, svg: serializeIconSvg(icon) })),
    null,
    2,
  );
