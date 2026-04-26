export function Footer() {
  return (
    <footer
      id="contact"
      className="relative text-white"
      dir="rtl"
      style={{
        background:
          'linear-gradient(180deg, #5fc6eb 0%, #27aae1 60%, #1888c2 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="border-t border-white/15 pt-12">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <p
                className="text-2xl font-extrabold"
                style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
              >
                OneQMethod
              </p>
              <p className="mt-1 text-sm text-white/80">מתודולוגיה</p>
            </div>
            <div>
              <p
                className="text-2xl font-extrabold"
                style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
              >
                Ness
              </p>
              <p className="mt-1 text-sm text-white/80">אינטגרציה ופיתוח</p>
            </div>
            <div>
              <p
                className="text-2xl font-extrabold"
                style={{ fontFamily: 'var(--font-rubik), sans-serif' }}
              >
                משרד הבינוי
              </p>
              <p className="mt-1 text-sm text-white/80">לקוח</p>
            </div>
          </div>

          <p className="mt-12 text-center text-xs text-white/70">
            © 2026 · מערכת זכאות למשכנתא · גרסת הצגה
          </p>
        </div>
      </div>
    </footer>
  )
}
