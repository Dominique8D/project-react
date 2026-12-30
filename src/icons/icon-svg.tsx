import type { IconShape } from './icon-definitions';
import styles from './icon.module.css';

type IconSvgProps = {
  shapes: IconShape[];
};

const IconSvg = ({ shapes }: IconSvgProps) => (
  <svg className={styles.icon} viewBox='0 0 24 24' aria-hidden='true'>
    {shapes.map((shape) => (
      <g
        key={shape.id}
        transform={
          shape.offsetX || shape.offsetY
            ? `translate(${shape.offsetX} ${shape.offsetY})`
            : undefined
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
    ))}
  </svg>
);

export default IconSvg;
