import { Rocket } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

type Phase = {
  num: number
  date: string
  title: string
  isLaunch?: boolean
}

const PHASES: Phase[] = [
  { num: 1, date: 'עכשיו → ספטמבר 2025', title: 'איסוף דרישות ותיאום' },
  { num: 2, date: 'ספטמבר 2025 → יוני 2026', title: 'פיתוח ובדיקות' },
  { num: 3, date: 'יוני → אוגוסט 2026', title: 'הכנה והעברת נתונים' },
  { num: 4, date: 'אוגוסט 2026', title: '🚀 עליה לאוויר', isLaunch: true },
]

export function Timeline() {
  return (
    <section className="bg-white py-24" dir="rtl">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading pill="לוח זמנים" title="המסע מהיום ועד השקה" />

        <div className="relative mx-auto mt-16 max-w-5xl">
          {/* Vertical line */}
          <span
            aria-hidden="true"
            className="absolute right-1/2 top-0 h-full w-px translate-x-1/2 bg-gradient-to-b from-[#27aae1]/30 via-[#27aae1]/30 to-[#27aae1]/60"
          />

          <ul className="space-y-12 md:space-y-20">
            {PHASES.map((p, i) => {
              const right = i % 2 === 0 // even = right, odd = left
              return (
                <li
                  key={p.num}
                  className="relative grid gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Numbered marker (always centered) */}
                  <div className="absolute right-1/2 top-4 z-10 translate-x-1/2">
                    {p.isLaunch ? (
                      <span
                        className="grid size-12 place-items-center rounded-full text-white shadow-[0_10px_30px_-10px_rgba(39,170,225,0.6)]"
                        style={{
                          background:
                            'linear-gradient(135deg, #1888c2 0%, #27aae1 50%, #5fc6eb 100%)',
                        }}
                      >
                        <Rocket className="size-5" strokeWidth={2.5} />
                      </span>
                    ) : (
                      <span className="grid size-12 place-items-center rounded-full border-2 border-[#27aae1] bg-white text-base font-bold text-[#1a8bbf]">
                        {p.num}
                      </span>
                    )}
                  </div>

                  {/* Card on alternating side */}
                  {right ? (
                    <>
                      <Reveal>
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:mr-12">
                          <p className="text-sm font-bold text-[#1a8bbf]">
                            {p.date}
                          </p>
                          <p
                            className="mt-2 text-xl font-bold text-[#0a1628]"
                            style={{
                              fontFamily: 'var(--font-rubik), sans-serif',
                            }}
                          >
                            {p.title}
                          </p>
                        </div>
                      </Reveal>
                      <div className="hidden md:block" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" />
                      <Reveal>
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:ml-12">
                          <p className="text-sm font-bold text-[#1a8bbf]">
                            {p.date}
                          </p>
                          <p
                            className="mt-2 text-xl font-bold text-[#0a1628]"
                            style={{
                              fontFamily: 'var(--font-rubik), sans-serif',
                            }}
                          >
                            {p.title}
                          </p>
                        </div>
                      </Reveal>
                    </>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
