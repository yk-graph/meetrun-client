import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { GoogleAnalytics } from '@next/third-parties/google'
import '@/styles/globals.css'

import { LoginModal, RegisterModal } from '@/components/modal'
import { ToastProvider } from '@/providers'

// Tips: local でフォントを読み込む方法
const hiraginoProW3 = localFont({
  src: '../fonts/HiraginoKakuGothicProW3.otf',
  variable: '--font-hiragino-pro-w3',
  weight: '100 900',
})
const hiraginoProW6 = localFont({
  src: '../fonts/HiraginoKakuGothicProW6.otf',
  variable: '--font-hiragino-pro-w6',
  weight: '100 900',
})

// Tips: HTMLのviewportを設定する方法
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | 全国1400ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRun | ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
  openGraph: {
    images: '/image/common/top-main.jpg',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${hiraginoProW3.variable} ${hiraginoProW6.variable} scroll-smooth`}>
      <body>
        {/* Providers */}
        <ToastProvider />

        {/* modal */}
        <LoginModal />
        <RegisterModal />

        {/* Body */}
        {children}
      </body>
      <GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS_ID!} />
    </html>
  )
}
