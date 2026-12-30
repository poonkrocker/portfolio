import type { ProjectStatus } from '../data/portfolio';

export function statusToAttr(status: ProjectStatus): string {
  if (status === 'Production') return 'production';
  if (status === 'Live-Piloted') return 'live-piloted';
  return 'built-hardened';
}
