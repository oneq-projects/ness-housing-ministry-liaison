import {
  Building,
  ClipboardList,
  Cpu,
  Database,
  FileText,
  Server,
  User,
} from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const TOP_NODES = [
  { label: 'אזרח', icon: User },
  { label: 'פורטל אישי', icon: Building },
  { label: 'שאלון דינמי', icon: ClipboardList },
  { label: 'מנוע זכאות', icon: Cpu },
  { label: 'תוצאה מלאה', icon: FileText },
]

export function Architecture() {
  return (
    <section className="bg-[#f5f9fc] py-24" dir="rtl">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          pill="ארכיטקטורה"
          title="זרימת המידע מקצה לקצה"
          subtitle="שלב 1: שירותי Mock לאינטגרציות. שלב 2: אינטגרציה אמיתית מול מאגרי הממשלה."
        />

        <Reveal delay={100}>
          <div className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_30px_80px_-30px_rgba(15,40,80,0.15)] md:p-10">
            {/* Top row — main flow */}
            <div className="grid gap-3 md:grid-cols-5">
              {TOP_NODES.map((n, i) => {
                const Icon = n.icon
                return (
                  <div key={n.label} className="relative">
                    <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-[#27aae1]/5 p-5 text-center shadow-sm">
                      <div className="mx-auto grid size-12 place-items-center rounded-xl bg-[#27aae1]/10">
                        <Icon
                          className="size-5 text-[#1a8bbf]"
                          strokeWidth={2}
                        />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-slate-800">
                        {n.label}
                      </p>
                    </div>
                    {/* Connector to next (in RTL, line goes from right edge of this to left edge of next visually = RTL means next is to the left in DOM but visually we want continuous flow) */}
                    {i < TOP_NODES.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 hidden h-px w-3 -translate-y-1/2 bg-[#27aae1]/30 md:block"
                        style={{ left: '-0.375rem' }}
                      />
                    ) : null}
                  </div>
                )
              })}
            </div>

            {/* Vertical connector */}
            <div className="my-6 flex justify-center">
              <span className="block h-12 w-px bg-gradient-to-b from-[#27aae1]/40 to-emerald-400/40" />
            </div>

            {/* Bottom row — integrations (RTL: Bank API on right, GTB on left) */}
            <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200/60 bg-gradient-to-br from-white to-emerald-50/40 p-5 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-xl bg-emerald-100">
                  <Server className="size-5 text-emerald-600" strokeWidth={2} />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Bank API
                </p>
              </div>
              <div className="rounded-2xl border border-[#27aae1]/30 bg-gradient-to-br from-white to-[#27aae1]/5 p-5 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-xl bg-[#27aae1]/15">
                  <Database
                    className="size-5 text-[#1a8bbf]"
                    strokeWidth={2}
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  GTB Gateway
                </p>
              </div>
            </div>

            {/* Phase legend */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs">
              <span className="rounded-full bg-amber-100 px-3 py-1 font-bold text-amber-800">
                שלב 1 · Mock Services
              </span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
                שלב 2 · אינטגרציה אמיתית
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
