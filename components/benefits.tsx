import { Eye, SlidersHorizontal, Wallet, Zap } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const BENEFITS = [
  {
    icon: Zap,
    title: 'מהירות',
    desc: 'מענה זכאות מיידי במקום שבועות של המתנה',
    cardBg:
      'from-orange-50/80 to-amber-100/40 border-orange-200/40',
    iconBg: 'bg-gradient-to-br from-orange-400 to-amber-500',
  },
  {
    icon: Eye,
    title: 'שקיפות',
    desc: 'הסבר מלא על כל חישוב, ניקוד והחלטה',
    cardBg: 'from-sky-50/80 to-cyan-100/40 border-sky-200/40',
    iconBg: 'bg-gradient-to-br from-[#27aae1] to-[#5fc6eb]',
  },
  {
    icon: Wallet,
    title: 'חיסכון',
    desc: 'הפחתת בירוקרטיה ועלויות תפעול למשרד ולבנקים',
    cardBg:
      'from-emerald-50/80 to-teal-100/40 border-emerald-200/40',
    iconBg: 'bg-gradient-to-br from-emerald-400 to-teal-500',
  },
  {
    icon: SlidersHorizontal,
    title: 'גמישות',
    desc: 'כללים מוגדרים בטבלאות — קל לעדכן ללא שינויי קוד',
    cardBg:
      'from-violet-50/80 to-purple-100/40 border-violet-200/40',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600',
  },
]

export function Benefits() {
  return (
    <section className="bg-white py-24" dir="rtl">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          pill="ערך ויתרונות"
          title="ארבעה עקרונות שמניעים את המערכת"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon
            return (
              <Reveal key={b.title} delay={i * 100}>
                <div
                  className={`group relative h-full overflow-hidden rounded-3xl border bg-gradient-to-br p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(15,40,80,0.2)] ${b.cardBg}`}
                >
                  <div
                    className={`mb-6 grid size-12 place-items-center rounded-2xl shadow-md ${b.iconBg}`}
                  >
                    <Icon className="size-6 text-white" strokeWidth={2.5} />
                  </div>
                  <h3
                    className="text-xl font-bold text-[#0a1628]"
                    style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
                  >
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {b.desc}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
