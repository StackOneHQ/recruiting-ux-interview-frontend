import type { ReactElement } from 'react';

export type SkeletonProps = {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
  className?: string;
};

export function Skeleton(props: SkeletonProps): ReactElement {
  throw new Error('Skeleton is not implemented yet — see COMPONENT_TASKS.md');
}
