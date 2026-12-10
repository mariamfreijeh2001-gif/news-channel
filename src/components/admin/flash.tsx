import { Notice } from './ui';

export async function Flash({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  if (sp.error) return <Notice kind="error">{sp.error}</Notice>;
  if (sp.saved) return <Notice kind="success">Saved.</Notice>;
  if (sp.deleted) return <Notice kind="success">Deleted.</Notice>;
  return null;
}
