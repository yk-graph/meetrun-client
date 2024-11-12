import { Zen_Maru_Gothic } from 'next/font/google'
import './globals.css'

import { ConfettiProvider, ModalProvider, ToastProvider } from '@/providers'

// Tips: Google Fonts からフォントを取得して反映させる方法
const inter = Zen_Maru_Gothic({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '700', '900'],
})

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={inter.className}>
      <body>
        {/* Providers */}
        <ModalProvider />
        <ConfettiProvider />
        <ToastProvider />

        {/* Body */}
        {children}
      </body>
    </html>
  )
}
