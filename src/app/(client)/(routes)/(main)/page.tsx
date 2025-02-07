import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { MapPinned } from 'lucide-react'

import { TopSearchContentButton } from '@/components/action'
import { Heading, LoadingDot } from '@/components/common'
import { ParallaxContainer, ParallaxContentsContainer } from '@/components/container'

import TopProgramSection from './_server/top-program-section'
import TopUserSection from './_server/top-user-section'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | 全国1400ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/top-main.jpg' },
}

export default async function TopPage() {
  return (
    <ParallaxContainer imageUrl="/image/common/top-main.jpg">
      {/* FirstView */}
      <section className="relative h-svh w-full">
        <div className="absolute z-10 inset-0 bg-black/25" />
        <div className="absolute z-10 inset-0 bottom-10 m-auto h-fit w-fit flex flex-col items-center l-container">
          <div className="text-xl text-white/80 text-center space-y-2 mb-4">
            <h2>大自然の中で仲間と体を動かそう</h2>
            <p className="font-hPro6">アウトドアフィットネスジム</p>
          </div>
          <Image src="/logo/main-logo-white.svg" alt="MeetRun" height={80} width={320} priority />
        </div>
        <TopSearchContentButton className="fixed z-30 inset-x-0 mx-auto h-fit w-fit bottom-4" />
      </section>

      {/* program */}
      <section className="relative h-fit w-full z-10 bg-stone-50 l-container py-8">
        <Heading tag="h3" text="提供中のプログラム" subText="MeetRun Programs" />
        <Suspense fallback={<LoadingDot />}>
          <TopProgramSection />
        </Suspense>
      </section>

      {/* gym */}
      <ParallaxContentsContainer title="MeetRun Gym" height={320}>
        <div className="flex flex-col items-center gap-y-4">
          <p className="text-sm text-white text-center leading-6">
            MeetRunでは全国の公園や広場を<span className="font-hPro6">&quot;アウトドアフィットネスジム&quot;</span>
            として活用して様々なプログラムを提供しています。
            <br />
            自宅や職場の近くのジムを探して気になる運動プログラムに参加してみましょう！
          </p>
          <Link href="/gyms" prefetch className="flex items-center gap-x-4 text-white">
            <MapPinned size={20} />
            ジムを探す
          </Link>
        </div>
      </ParallaxContentsContainer>

      {/* member */}
      <section className="relative h-fit w-full z-10 bg-stone-50 l-container py-8">
        <Heading tag="h3" text="参加中のメンバー" subText="MeetRun Members" />
        <Suspense fallback={<LoadingDot />}>
          <TopUserSection />
        </Suspense>
      </section>

      {/* About */}
      <ParallaxContentsContainer title="About MeetRun" height={480}>
        <p className="text-sm text-white text-center leading-6">
          MeetRunはスポーツが好きで日頃スポーツする方には一緒にスポーツする仲間、新たなスポーツとの出会いを。
          <br />
          スポーツが苦手でスポーツを遠ざけていた方には楽しいスポーツプログラムを。
          <br />
          新たなスポーツ、仲間と出会え、スポーツが楽しくなる。そのためにMeetRunは存在しています。
          <br />
          地球環境に一切負荷のかけないフィットネスサービスを提供し人も地球も美しくを実現して参ります。
        </p>
      </ParallaxContentsContainer>
    </ParallaxContainer>
  )
}
