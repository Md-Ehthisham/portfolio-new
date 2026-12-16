import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MEA.H — Software Developer',
  description: 'A dark editorial portfolio for Mohammed Ehthishamul Haq.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
