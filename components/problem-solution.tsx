import { Check, TriangleAlert, X } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const oldProcess = [
  'האזרח חייב לפנות לבנק (אין גישה ישירה למשרד)',
  'תהליך ידני, איטי ולא שקוף',
  'הבנק מגיש את הבקשה בשם האזרח',
  'עיכובים ושגיאות בדיעבד',
  'האזרח לא מקבל הסברים על ההחלטות',
]

const newSystem = [
  'האזרח פונה ישירות און-ליין',
  'מענה זכאות מיידי',
  'שקיפות מלאה — הסבר על כל שלב וחישוב',
  'חיסכון בזמן ומשאבים לכל הצדדים',
  'הבנקים פטורים מפיתוח לכל שינוי כלל',
]

export function ProblemSolution() {
  return (
    <section id="problem" className="relative bg-[#f5f9fc] py-24" dir="rtl">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          pill="הבעיה והפתרון"
          title={
            <>
              מבירוקרטיה אטומה — לחוויה
              <br />
              דיגיטלית שקופה
            </>
          }
          subtitle="השוואה בין המצב הקיים למערכת החדשה"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <Reveal delay={0}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-rose-200/60 bg-gradient-to-br from-white to-rose-50/30 p-8 shadow-sm md:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                <TriangleAlert className="size-3.5" />
                מצב נוכחי
              </span>
              <h3
                className="mt-4 text-2xl font-bold text-[#0a1628] md:text-3xl"
                style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
              >
                התהליך הישן
              </h3>
              <ul className="mt-6 space-y-4">
                {oldProcess.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-right text-slate-700"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                      <X className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-relaxed md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div
              className="group relative h-full overflow-hidden rounded-3xl border border-[#27aae1]/30 p-8 text-white shadow-[0_20px_60px_-20px_rgba(39,170,225,0.5)] md:p-10"
              style={{
                background:
                  'linear-gradient(135deg, #1888c2 0%, #27aae1 50%, #5fc6eb 100%)',
              }}
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    'radial-gradient(at 20% 80%, rgba(255,255,255,0.4), transparent 50%)',
                }}
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  <Check className="size-3.5" strokeWidth={3} />
                  מערכת חדשה
                </span>
                <h3
                  className="mt-4 text-2xl font-bold md:text-3xl"
                  style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
                >
                  העתיד הדיגיטלי
                </h3>
                <ul className="mt-6 space-y-4">
                  {newSystem.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-right">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur-md">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-relaxed md:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
