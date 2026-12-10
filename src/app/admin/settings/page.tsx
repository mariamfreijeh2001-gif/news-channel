import { requireStaff } from '@/lib/admin/session';
import { defaultSettings } from '@/lib/content/defaults';
import { PageHeader, Field, input, button } from '@/components/admin/ui';
import { Flash } from '@/components/admin/flash';
import { saveSettings, saveMenu } from '@/lib/admin/settings-actions';

const GROUPS: { title: string; fields: { key: string; label: string; textarea?: boolean; dir?: 'rtl'; hint?: string }[] }[] = [
  {
    title: 'Publication',
    fields: [
      { key: 'name', label: 'Name' },
      { key: 'nameAr', label: 'Name (Arabic)', dir: 'rtl' },
      { key: 'tagline', label: 'Tagline' },
      { key: 'taglineAr', label: 'Tagline (Arabic)', dir: 'rtl' },
      { key: 'description', label: 'Description (meta, feeds)', textarea: true },
      { key: 'descriptionAr', label: 'Description (Arabic)', textarea: true, dir: 'rtl' },
      { key: 'edition', label: 'Edition label', hint: 'Shown in the masthead next to the date.' },
      { key: 'foundedYear', label: 'Founded (year)' },
    ],
  },
  {
    title: 'Ownership and disclosure',
    fields: [
      { key: 'ownerName', label: 'Publishing entity (legal name)', hint: 'Used in the About page, disclosures and Organization structured data.' },
      { key: 'ownerNameAr', label: 'Publishing entity (Arabic)', dir: 'rtl' },
      { key: 'ownedDisclosure', label: 'Disclosure text for owned companies', textarea: true },
      { key: 'ownedDisclosureAr', label: 'Disclosure (Arabic)', textarea: true, dir: 'rtl' },
    ],
  },
  {
    title: 'Contact',
    fields: [
      { key: 'contactEmail', label: 'General email' },
      { key: 'editorialEmail', label: 'Editorial / corrections email' },
      { key: 'partnershipsEmail', label: 'Partnerships / media email' },
      { key: 'address', label: 'Address' },
      { key: 'phone', label: 'Phone' },
    ],
  },
  {
    title: 'Brand, newsletter and analytics',
    fields: [
      { key: 'logoUrl', label: 'Logo URL (SVG)' },
      { key: 'defaultOgImage', label: 'Default social image (1200×630)' },
      { key: 'newsletterName', label: 'Newsletter name' },
      { key: 'newsletterNameAr', label: 'Newsletter name (Arabic)', dir: 'rtl' },
      { key: 'newsletterCadence', label: 'Cadence text' },
      { key: 'gaMeasurementId', label: 'GA4 measurement ID', hint: 'Loads only after the visitor accepts analytics.' },
    ],
  },
];

export default async function SettingsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { supabase } = await requireStaff('admin');
  const [{ data: rows }, { data: menus }] = await Promise.all([supabase.from('site_settings').select('key, value'), supabase.from('menus').select('location, items').order('location')]);
  const current: Record<string, unknown> = { ...defaultSettings };
  for (const r of rows ?? []) if (r.key.startsWith('site.')) current[r.key.slice(5)] = r.value;
  const locations = ['primary', 'footer_publication', 'footer_participate', 'footer_legal'];
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Settings" description="Publication identity, ownership disclosure, contact details and menus." />
      <form action={saveSettings} className="space-y-8">
        {GROUPS.map((g) => (
          <section key={g.title} className="border border-rule p-4">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-kicker">{g.title}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {g.fields.map((f) => (
                <Field key={f.key} label={f.label} hint={f.hint} className={f.textarea ? 'md:col-span-2' : undefined}>
                  {f.textarea ? <textarea name={f.key} rows={3} className={input} defaultValue={String(current[f.key] ?? '')} dir={f.dir} /> : <input name={f.key} className={input} defaultValue={String(current[f.key] ?? '')} dir={f.dir} />}
                </Field>
              ))}
            </div>
          </section>
        ))}
        <button className={button('primary')}>Save settings</button>
      </form>
      <section id="menus" className="mt-10">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-kicker">Menus</h2>
        <p className="mb-3 text-sm text-ink-soft">Each menu is a JSON list of {'{"label","labelAr","href","external"}'} items. Primary navigation normally mirrors the categories (use /slug paths).</p>
        <div className="grid gap-4 md:grid-cols-2">
          {locations.map((loc) => {
            const m = menus?.find((x) => x.location === loc);
            return (
              <form key={loc} action={saveMenu} className="border border-rule p-3">
                <input type="hidden" name="location" value={loc} />
                <Field label={loc}>
                  <textarea name="items" rows={8} className={`${input} font-mono text-xs`} defaultValue={JSON.stringify(m?.items ?? [], null, 2)} />
                </Field>
                <button className={`${button('secondary')} mt-2`}>Save {loc}</button>
              </form>
            );
          })}
        </div>
      </section>
    </>
  );
}
