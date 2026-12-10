import { saveRecord, deleteRecord } from '@/lib/admin/crud';
import { Field, input, button } from './ui';

export type FieldDef = { name: string; label: string; type?: 'text' | 'textarea' | 'html' | 'number' | 'checkbox' | 'select' | 'date' | 'datetime' | 'email' | 'url'; options?: { value: string; label: string }[]; hint?: string; rows?: number; dir?: 'rtl' | 'ltr'; required?: boolean; span?: 2 };

/** Server-rendered form bound to the generic saveRecord action. */
export function RecordForm({ table, record, fields, back, compact, submitLabel = 'Save', allowDelete }: { table: string; record?: Record<string, unknown> | null; fields: FieldDef[]; back?: string; compact?: boolean; submitLabel?: string; allowDelete?: boolean }) {
  const val = (n: string) => {
    const v = record?.[n];
    if (v === null || v === undefined) return '';
    if (typeof v === 'object') return JSON.stringify(v, null, 2);
    return String(v);
  };
  return (
    <>
    <form action={saveRecord} className={compact ? 'flex flex-wrap items-end gap-2' : 'grid gap-4 md:grid-cols-2'}>
      <input type="hidden" name="_table" value={table} />
      {record?.id ? <input type="hidden" name="id" value={String(record.id)} /> : null}
      {back ? <input type="hidden" name="_back" value={back} /> : null}
      {fields.map((f) => {
        const common = { name: f.name, required: f.required, className: input, defaultValue: val(f.name), dir: f.dir };
        let control: React.ReactNode;
        switch (f.type) {
          case 'textarea':
          case 'html':
            control = <textarea {...common} rows={f.rows ?? (f.type === 'html' ? 10 : 3)} className={`${input} ${f.type === 'html' ? 'font-mono text-xs' : ''}`} />;
            break;
          case 'checkbox':
            return (
              <label key={f.name} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name={f.name} defaultChecked={Boolean(record?.[f.name])} /> {f.label}
              </label>
            );
          case 'select':
            control = (
              <select {...common}>
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            );
            break;
          case 'datetime':
            control = <input {...common} type="datetime-local" defaultValue={val(f.name) ? toLocal(val(f.name)) : ''} />;
            break;
          case 'date':
            control = <input {...common} type="date" defaultValue={val(f.name).slice(0, 10)} />;
            break;
          default:
            control = <input {...common} type={f.type ?? 'text'} />;
        }
        return (
          <Field key={f.name} label={f.label} hint={f.hint} className={f.span === 2 ? 'md:col-span-2' : compact ? 'min-w-40' : undefined}>
            {control}
          </Field>
        );
      })}
      <div className={compact ? '' : 'md:col-span-2 flex gap-2'}>
        <button className={button('primary')}>{submitLabel}</button>
      </div>
    </form>
    {allowDelete && record?.id ? <div className="mt-2"><DeleteButton table={table} id={String(record.id)} back={back} /></div> : null}
    </>
  );
}

export function DeleteButton({ table, id, back, label = 'Delete' }: { table: string; id: string; back?: string; label?: string }) {
  return (
    <form action={deleteRecord} className="inline">
      <input type="hidden" name="_table" value={table} />
      <input type="hidden" name="id" value={id} />
      {back ? <input type="hidden" name="_back" value={back} /> : null}
      <button className={button('danger')}>{label}</button>
    </form>
  );
}

function toLocal(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
