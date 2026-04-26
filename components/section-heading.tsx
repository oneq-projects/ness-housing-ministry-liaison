import type { ReactNode } from 'react'
import { Reveal } from './reveal'

export function SectionHeading({
  pill,
  pillColor = 'sky',
  title,
  subtitle,
  children,
}: {
  pill: string
  pillColor?: 'sky' | 'amber' | 'emerald'
  title: ReactNode
  subtitle?: string
  children?: ReactNode
}) {
  const pillClass = {
    sky: 'border-[#27aae1]/30 bg-[#27aae1]/10 text-[#1a8bbf]',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  }[pillColor]

  return (
    <div className="text-center">
      <Reveal>
        <span
          className={`inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold ${pillClass}`}
        >
          {pill}
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h2
          className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-[#0a1628] md:text-5xl"
          style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle ? (
        <Reveal delay={160}>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
            {subtitle}
          </p>
        </Reveal>
      ) : null}

      {children}
    </div>
  )
}
