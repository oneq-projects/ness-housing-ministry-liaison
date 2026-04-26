import { ArrowDown, Building2, CheckCircle2, Sparkles, Zap } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden text-white" dir="rtl">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #1888c2 0%, #27aae1 45%, #5fc6eb 100%)',
        }}
      />
      {/* Mesh overlay */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(at 80% 20%, rgba(255,255,255,0.25) 0px, transparent 50%), radial-gradient(at 20% 60%, rgba(95,198,235,0.4) 0px, transparent 50%)',
        }}
      />
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Right side (text) — first in RTL */}
          <div className="text-right">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-md">
              <Building2 className="size-4" />
              משרד הבינוי והשיכון
            </span>

            <h1
              className="mt-6 text-4xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl"
              style={{ fontFamily: 'var(--font-rubik), system-ui, sans-serif' }}
            >
              מערכת זכאות למשכנתא
              <br />
              <span className="text-white/85">לחסרי דיור</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
              מהפכה דיגיטלית בתהליך קבלת סיוע בדיור — שקיפות מלאה, מענה מיידי
              וחיסכון בבירוקרטיה.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#steps"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-[#1a8bbf] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_50px_-10px_rgba(0,0,0,0.4)]"
              >
                <Sparkles className="size-4" />
                צפו בתהליך
              </a>
              <a
                href="#problem"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                גלילה לסיור
                <ArrowDown className="size-4" />
              </a>
            </div>
          </div>

          {/* Left side (status card) */}
          <div className="relative">
            {/* Decorative concentric circles */}
            <div className="pointer-events-none absolute inset-0 -m-12 flex items-center justify-center">
              <div className="size-[120%] rounded-full border border-white/20" />
              <div className="absolute size-[90%] rounded-full border border-white/15" />
              <div className="absolute size-[60%] rounded-full border border-dashed border-white/20" />
            </div>

            {/* Glow ring */}
            <div className="relative rounded-3xl bg-white/10 p-6 backdrop-blur-md ring-1 ring-white/20 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
              {/* The actual status card */}
              <div className="relative rounded-2xl bg-white p-6 text-[#0a1628] shadow-lg">
                <div className="flex items-center justify-between">
                  <CheckCircle2
                    className="size-8 fill-emerald-100 text-emerald-500"
                    strokeWidth={2.5}
                  />
                  <div className="text-right">
                    <p className="text-xs text-slate-500">סטטוס בקשה</p>
                    <p className="text-base font-bold text-emerald-600">מאושר</p>
                  </div>
                </div>

                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="grid size-9 place-items-center rounded-full bg-amber-50">
                    <Zap className="size-4 fill-amber-400 text-amber-500" />
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold tabular-nums">2,100</p>
                  <p className="text-xs text-slate-500">ניקוד</p>
                </div>

                <div className="mt-4 flex items-end justify-between">
                  <p
                    className="text-3xl font-extrabold tabular-nums text-[#1a8bbf]"
                    style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
                  >
                    ₪ 154,200
                  </p>
                  <p className="text-xs text-slate-500">סכום סיוע</p>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: '78%',
                      background:
                        'linear-gradient(90deg, #27aae1, #5fc6eb)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats trio */}
        <div className="mt-20 grid grid-cols-3 gap-6 border-t border-white/15 pt-10 text-right md:gap-12">
          <Stat label="טווח סיוע ₪" value="85K-161K" />
          <Stat label="טווח ניקוד" value="600-2200" />
          <Stat label="שלבים בתהליך" value="5" />
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p
        className="text-3xl font-extrabold leading-none tabular-nums md:text-5xl"
        style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
      >
        {value}
      </p>
      <p className="mt-2 text-xs text-white/75 md:text-sm">{label}</p>
    </div>
  )
}
