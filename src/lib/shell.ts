/**
 * Counts and the two “start here” links the header and mobile menu share.
 * Built once per page from the content collections. No DOM, no React.
 */
import { liveStudioModules } from '@/data/studio';
import {
  getPublishedGuides,
  getPublishedNotes,
  getPublishedPaths,
  type Note,
  type Path,
} from '@/lib/content';

export interface ShellData {
  counts: {
    studio: number;
    knowledge: number;
    'learning-paths': number;
    guides: number;
  };
  primary: Path | undefined;
  newest: Note | undefined;
}

export async function getShellData(): Promise<ShellData> {
  const [notes, guides, paths] = await Promise.all([
    getPublishedNotes(),
    getPublishedGuides(),
    getPublishedPaths(),
  ]);
  return {
    counts: {
      studio: liveStudioModules().length,
      knowledge: notes.length,
      'learning-paths': paths.length,
      guides: guides.length,
    },
    primary: paths.find((path) => path.data.primary),
    newest: notes[0],
  };
}

export function countLabel(id: string, counts: ShellData['counts']): string | undefined {
  if (id === 'studio') return `${counts.studio} live figures`;
  if (id === 'knowledge') return `${counts.knowledge} notes`;
  if (id === 'learning-paths') return `${counts['learning-paths']} paths`;
  if (id === 'guides') return `${counts.guides} guides`;
  return undefined;
}
