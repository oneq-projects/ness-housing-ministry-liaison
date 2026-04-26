'use client'

import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  ClipboardCheck,
  FileCheck2,
  Home,
  Pause,
  Play,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionHeading } from './section-heading'
import { Step1Mock, Step2Mock, Step3Mock, Step4Mock, Step5Mock } from './step-mocks'
import { Reveal } from './reveal'

type StepDef = {
  num: number
  title: string
  shortTitle: string
  description: string
  bullets: string[]
  icon: typeof Home
  iconBg: string
  iconColor: string
  mock: () => React.JSX.Element
}

const STEPS: StepDef[] = [
  {
    num: 1,
    title: 'כניסה ובחירת מסלול',
    shortTitle: 'כניסה ובחירת מסלול',
    description: 'האזרח נכנס לפורטל המשרד ובוחר את סוג הבקשה.',
    bullets: [
      'בדיקת זכאות ישירה (מחייבת)',
      'סימולציה — בדיקה חופשית ללא התחייבות',
      'כניסה מאובטחת באמצעות הזדהות לאומית',
    ],
    icon: Home,
    iconBg: 'from-[#27aae1] to-[#5fc6eb]',
    iconColor: 'text-white',
    mock: Step1Mock,
  },
  {
    num: 2,
    title: 'מצב משפחתי — ניתוב',
    shortTitle: 'מצב משפחתי — ...',
    description: 'שאלה אחת מנתבת לשאלון המתאים.',
    bullets: [
      'רווק/ה',
      'נשוי/אה • זוג רשום',
      'הורה יחיד',
      'ידועים בציבור',
      'רשומים להירשם תוך 3 חודשים',
    ],
    icon: Users,
    iconBg: 'from-emerald-400 to-teal-500',
    iconColor: 'text-white',
    mock: Step2Mock,
  },
  {
    num: 3,
    title: 'שאלון דינמי',
    shortTitle: 'שאלון דינמי',
    description: 'עיקרון "שאל פעם אחת" — שליפה אוטומטית ממאגרי הממשלה.',
    bullets: [
      'יחיד: מעמד הגירה, ת.לידה, אחים, צבא, נכות',
      'זוג: נתונים לשני בני הזוג, ילדים, שירות, נכות',
      'הורה יחיד: ניקוד קבוע 2200 — ללא שאלות נוספות',
    ],
    icon: ClipboardCheck,
    iconBg: 'from-orange-400 to-amber-500',
    iconColor: 'text-white',
    mock: Step3Mock,
  },
  {
    num: 4,
    title: 'מנוע הזכאות',
    shortTitle: 'מנוע הזכאות',
    description: 'חישוב ניקוד לפי קריטריונים — תרגום לסכום סיוע ב-₪.',
    bullets: [
      'ותק / עליה',
      'שירות צבאי',
      'נכות',
      'מצב משפחתי וילדים / אחים',
      'ניקוד 600–2200 → סיוע ₪ 85,250–161,665',
    ],
    icon: Calculator,
    iconBg: 'from-violet-500 to-purple-600',
    iconColor: 'text-white',
    mock: Step4Mock,
  },
  {
    num: 5,
    title: 'תוצאות והסבר מלא',
    shortTitle: 'תוצאות והסבר ...',
    description: 'תצוגת זכאות מלאה ושקופה.',
    bullets: [
      'זכאי / לא זכאי',
      'ניקוד סופי ופירוט מרכיבים',
      'בסיס משכנתא, בונוס שירות, השלמת ותק',
      'תוספת 10+, תוספות נדל"ן (אם הוזן נכס)',
    ],
    icon: FileCheck2,
    iconBg: 'from-teal-400 to-emerald-500',
    iconColor: 'text-white',
    mock: Step5Mock,
  },
]

export function Steps() {
  const [active, setActive] = useState(1)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev >= STEPS.length ? 1 : prev + 1))
    }, 4500)
    return () => window.clearInterval(id)
  }, [playing])

  const step = STEPS[active - 1]
  const Icon = step.icon
  const Mock = step.mock

  return (
    <section
      id="steps"
      className="relative overflow-hidden bg-gradient-to-b from-[#f5f9fc] to-white py-24"
      dir="rtl"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(at 80% 20%, rgba(39,170,225,0.15), transparent 50%), radial-gradient(at 20% 80%, rgba(95,198,235,0.1), transparent 50%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          pill="לב המערכת"
          title="תהליך הזכאות — חמישה שלבים"
          subtitle="לחצו על שלב או הפעילו מצב הצגה לסיור אוטומטי"
        />

        <Reveal delay={200}>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-[#27aae1]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#1a8bbf] shadow-sm transition hover:bg-[#27aae1]/5"
            >
              {playing ? (
                <>
                  <Pause className="size-4" />
                  עצירת מצב הצגה
                </>
              ) : (
                <>
                  <Play className="size-4 fill-current" />
                  הפעלת מצב הצגה
                </>
              )}
            </button>
          </div>
        </Reveal>

        {/* Step pills */}
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5">
          {STEPS.map((s) => {
            const SIcon = s.icon
            const isActive = s.num === active
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  setActive(s.num)
                  setPlaying(false)
                }}
                className={
                  `group relative overflow-hidden rounded-2xl border p-4 text-right transition-all ` +
                  (isActive
                    ? 'border-[#27aae1] bg-white shadow-[0_10px_40px_-15px_rgba(39,170,225,0.4)] scale-[1.02]'
                    : 'border-slate-200 bg-white/60 hover:border-[#27aae1]/40 hover:bg-white')
                }
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${s.iconBg} shadow-md`}
                  >
                    <SIcon className={`size-5 ${s.iconColor}`} strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">שלב {s.num}</div>
                    <div className="truncate text-sm font-semibold text-slate-900">
                      {s.shortTitle}
                    </div>
                  </div>
                </div>
                {isActive ? (
                  <span className="absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 rounded-t-full bg-[#27aae1]" />
                ) : null}
              </button>
            )
          })}
        </div>

        {/* Active step detail card */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_30px_80px_-30px_rgba(15,40,80,0.15)]">
          <div className="grid gap-10 p-8 md:grid-cols-2 md:p-12">
            {/* Right side — title + bullets */}
            <div key={`r-${active}`} className="text-right animate-step-in">
              <div className="flex items-center justify-end gap-4">
                <div>
                  <div className="text-sm font-semibold text-[#1a8bbf]">
                    שלב {step.num}
                  </div>
                  <h3
                    className="mt-1 text-2xl font-bold text-[#0a1628] md:text-3xl"
                    style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
                  >
                    {step.title}
                  </h3>
                </div>
                <span
                  className={`grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${step.iconBg} shadow-lg`}
                >
                  <Icon className={`size-7 ${step.iconColor}`} strokeWidth={2.5} />
                </span>
              </div>
              <p className="mt-4 text-base text-slate-600 md:text-lg">
                {step.description}
              </p>
              <ul className="mt-6 space-y-3">
                {step.bullets.map((b, i) => (
                  <li
                    key={b}
                    className="flex items-center gap-3 rounded-xl bg-[#27aae1]/5 px-4 py-3"
                    style={{
                      animation: `step-fade-in 500ms ${100 + i * 80}ms both`,
                    }}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#27aae1] text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-right text-sm text-slate-800 md:text-base">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Left side — mock visual */}
            <div
              key={`l-${active}`}
              className="rounded-2xl bg-gradient-to-br from-[#27aae1]/5 to-[#5fc6eb]/10 p-6 md:p-8 animate-step-in"
            >
              <Mock />
            </div>
          </div>

          {/* Navigation footer */}
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 md:px-12">
            <button
              type="button"
              onClick={() => {
                setActive((p) => (p > 1 ? p - 1 : STEPS.length))
                setPlaying(false)
              }}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <ArrowRight className="size-4" />
              הבא
            </button>

            <div className="flex items-center gap-2">
              {STEPS.map((s) => (
                <span
                  key={s.num}
                  className={
                    `h-2 rounded-full transition-all ` +
                    (s.num === active
                      ? 'w-8 bg-[#27aae1]'
                      : 'w-2 bg-slate-300/60')
                  }
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setActive((p) => (p < STEPS.length ? p + 1 : 1))
                setPlaying(false)
              }}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              קודם
              <ArrowLeft className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes step-fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-step-in {
          animation: step-fade-in 500ms ease-out both;
        }
      `}</style>
    </section>
  )
}
