import type { ReactNode } from 'react';
import styles from './tool-panel.module.css';

type ToolPanelProps = {
  title: string;
  children: ReactNode;
};

const ToolPanel = ({ title, children }: ToolPanelProps) => (
  <details className={styles.tool} open>
    <summary className={styles.toolTitle}>{title}</summary>
    <div className={styles.toolContent}>{children}</div>
  </details>
);

export default ToolPanel;
