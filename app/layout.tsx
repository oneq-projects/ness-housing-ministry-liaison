import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Heebo, Rubik } from 'next/font/google'
import './globals.css'

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  variable: '--font-heebo',
  display: 'swap',
})

const rubik = Rubik({
  subsets: ['hebrew', 'latin'],
  variable: '--font-rubik',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'מערכת זכאות למשכנתא | משרד הבינוי והשיכון',
  description:
    'מהפכה דיגיטלית בתהליך קבלת סיוע בדיור — שקיפות מלאה, מענה מיידי וחיסכון בבירוקרטיה.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${rubik.variable}`}>
      <body>{children}</body>
    </html>
  )
}
