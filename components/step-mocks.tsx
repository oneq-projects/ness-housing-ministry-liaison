import { Sparkles } from 'lucide-react'

export function Step1Mock() {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border-2 border-[#27aae1] bg-white p-5 shadow-[0_8px_30px_-10px_rgba(39,170,225,0.4)]">
        <div className="text-right">
          <p className="font-bold text-[#0a1628]">בדיקת זכאות ישירה</p>
          <p className="mt-1 text-sm text-slate-500">מחייבת — תיק רשמי</p>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-right">
          <p className="font-bold text-[#0a1628]">סימולציה</p>
          <p className="mt-1 text-sm text-slate-500">בדיקה חופשית</p>
        </div>
      </div>
      <div className="rounded-2xl border border-dashed border-[#27aae1]/40 bg-[#27aae1]/5 p-5">
        <div className="flex items-center justify-end gap-2 text-right">
          <p className="text-sm font-semibold text-[#1a8bbf]">הזדהות לאומית</p>
          <Sparkles className="size-4 text-[#27aae1]" />
        </div>
      </div>
    </div>
  )
}

export function Step2Mock() {
  const options = [
    { label: 'רווק/ה', selected: false },
    { label: 'נשוי/אה', selected: true },
    { label: 'הורה יחיד', selected: false },
    { label: 'ידועים בציבור', selected: false },
    { label: 'רשומים להירשם', selected: false },
  ]
  return (
    <div className="space-y-2.5">
      {options.map((o) => (
        <div
          key={o.label}
          className={
            `flex items-center justify-between rounded-xl border bg-white px-4 py-3 transition ` +
            (o.selected
              ? 'border-[#27aae1]/40 shadow-[0_4px_20px_-8px_rgba(39,170,225,0.3)]'
              : 'border-slate-200')
          }
        >
          <span className="grid size-5 place-items-center rounded-full border-2 border-slate-300">
            {o.selected ? (
              <span className="size-3 rounded-full bg-[#27aae1]" />
            ) : null}
          </span>
          <span
            className={
              'text-right font-medium ' +
              (o.selected ? 'text-[#0a1628]' : 'text-slate-700')
            }
          >
            {o.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export function Step3Mock() {
  const fields = [
    { label: 'ת.ז.', value: '0123•••••', auto: true },
    { label: 'מעמד הגירה', value: 'אזרח/עולה', auto: true },
    { label: 'תאריך לידה', value: '1990', auto: true },
    { label: 'שירות צבאי', value: '12 חודשים', auto: false },
    { label: 'אחים', value: '2', auto: false },
  ]
  return (
    <div className="space-y-2.5">
      {fields.map((f) => (
        <div
          key={f.label}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3"
        >
          <div className="flex items-start justify-between gap-4">
            {f.auto ? (
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                נשלף אוטומטית
              </span>
            ) : (
              <span />
            )}
            <div className="text-right">
              <p className="text-xs text-slate-500">{f.label}</p>
              <p className="font-bold text-[#0a1628]">{f.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Step4Mock() {
  const rows = [
    { label: 'ותק', value: '400+', pct: 50 },
    { label: 'שירות צבאי', value: '600+', pct: 70 },
    { label: 'מצב משפחתי', value: '800+', pct: 90 },
    { label: 'ילדים', value: '300+', pct: 35 },
  ]
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-bold text-violet-700">
          חישוב חי
        </span>
        <p className="text-sm font-semibold text-slate-700">חישוב ניקוד</p>
      </div>
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={r.label}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-bold tabular-nums text-[#1a8bbf]">
                {r.value}
              </span>
              <span className="text-slate-600">{r.label}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#27aae1] to-[#5fc6eb]"
                style={{
                  width: `${r.pct}%`,
                  animation: `bar-fill 800ms ${200 + i * 100}ms ease-out both`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-slate-100 pt-4">
        <div className="flex items-end justify-between">
          <p
            className="text-4xl font-extrabold tabular-nums text-[#0a1628]"
            style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
          >
            2100
          </p>
          <p className="text-sm font-semibold text-slate-500">ניקוד סופי</p>
        </div>
      </div>
      <style>{`
        @keyframes bar-fill { from { width: 0; } }
      `}</style>
    </div>
  )
}

export function Step5Mock() {
  const breakdown = [
    { label: 'בסיס משכנתא', value: '95,000 ₪' },
    { label: 'בונוס שירות', value: '18,000 ₪' },
    { label: 'השלמת ותק', value: '12,500 ₪' },
    { label: 'תוספת +10', value: '8,700 ₪' },
  ]
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="grid size-9 place-items-center rounded-full bg-emerald-100">
          <span className="size-3 rounded-full bg-emerald-500" />
        </span>
        <div className="text-right">
          <p className="text-xs text-slate-500">סטטוס</p>
          <p className="text-base font-bold text-emerald-600">זכאי לסיוע</p>
        </div>
      </div>

      <div className="space-y-2 border-y border-slate-100 py-4">
        {breakdown.map((b) => (
          <div
            key={b.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="font-bold tabular-nums text-slate-900">
              {b.value}
            </span>
            <span className="text-slate-600">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-gradient-to-l from-[#27aae1]/10 to-[#5fc6eb]/10 p-4">
        <div className="flex items-end justify-between">
          <p
            className="text-2xl font-extrabold tabular-nums text-[#1a8bbf]"
            style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
          >
            134,200 ₪
          </p>
          <p className="text-xs font-semibold text-slate-500">סך סיוע</p>
        </div>
      </div>
    </div>
  )
}
