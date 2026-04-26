import { ArrowLeft, Mail } from 'lucide-react'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden text-white" dir="rtl">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #1888c2 0%, #27aae1 50%, #5fc6eb 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(at 80% 20%, rgba(255,255,255,0.3), transparent 50%), radial-gradient(at 20% 80%, rgba(95,198,235,0.3), transparent 50%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
        <h2
          className="text-3xl font-extrabold leading-tight md:text-5xl lg:text-6xl"
          style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
        >
          מוכנים לראות את המערכת בפעולה?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 md:text-lg">
          הצטרפו לדמו מלא וגלו איך נראה תהליך זכאות מודרני, שקוף ומיידי.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#steps"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-[#1a8bbf] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_50px_-10px_rgba(0,0,0,0.4)]"
          >
            <ArrowLeft className="size-4" />
            לדמו המלא
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            צרו קשר
            <Mail className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
