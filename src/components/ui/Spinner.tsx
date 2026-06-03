import type { ReactElement } from 'react';

export type SpinnerProps = {
  size?: number;
  label?: string;
  className?: string;
};

export function Spinner(props: SpinnerProps): ReactElement {
  throw new Error('Spinner is not implemented yet — see COMPONENT_TASKS.md');
}
