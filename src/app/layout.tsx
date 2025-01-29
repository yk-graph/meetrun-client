import type { Metadata, Viewport } from 'next'
import { Gantari, M_PLUS_1 } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import '@/styles/globals.css'

import { LoginModal, RegisterModal } from '@/components/modal'
import { ToastProvider } from '@/providers'

// Tips: Google Fonts から複数のフォントを取得して反映させる方法
const mPlus = M_PLUS_1({
  preload: false, // 日本語フォントの場合は必要
  variable: '--font-m-plus',
  display: 'swap',
  weight: ['300', '400', '500', '700', '900'],
})

const gantari = Gantari({
  subsets: ['latin'],
  variable: '--font-gantari',
  display: 'swap',
  weight: ['300', '400', '500', '700', '900'],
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
    <html lang="ja" className={`${mPlus.variable} ${gantari.variable} scroll-smooth`}>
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
