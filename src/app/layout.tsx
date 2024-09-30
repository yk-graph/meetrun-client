import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'

import { Inter } from 'next/font/google'
import './globals.css'

import { ConfettiProvider, ToastProvider } from '@/providers'

const inter = Inter({ subsets: ['latin'] })

// [Tips] HTMLのviewportを設定する方法
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: 'MeetRun | 全世界で1000店舗突破!アウトドアフィットネスジム',
  description:
    'ココロ、カラダ、トトノウをコンセプトに、月会費無料で自分の好きなジムに入会できるアウトドアフィットネスプログラム。仲間と一緒に楽しくフィットネス。そして実年齢マイナス10歳の実現を。',
  openGraph: {
    images: '/images/common/top-main.jpg',
  },
}

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <ConfettiProvider />
        <ToastProvider />
        {children}
      </body>
      <GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS_ID!} />
    </html>
  )
}

export default RootLayout
