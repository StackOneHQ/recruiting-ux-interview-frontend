import type { ReactElement, ReactNode } from 'react';

export type SidePanelProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  width?: number;
  children?: ReactNode;
};

export function SidePanel(props: SidePanelProps): ReactElement {
  throw new Error('SidePanel is not implemented yet — see COMPONENT_TASKS.md');
}
