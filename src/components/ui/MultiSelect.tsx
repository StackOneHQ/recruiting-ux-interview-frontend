import type { ReactElement } from 'react';

export type MultiSelectOption = {
  label: string;
  value: string;
};

export type MultiSelectProps = {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
};

export function MultiSelect(props: MultiSelectProps): ReactElement {
  throw new Error('MultiSelect is not implemented yet — see COMPONENT_TASKS.md');
}
