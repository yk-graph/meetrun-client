export const dynamic = 'force-static'

import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'

import { getCurrentUser, getPrograms } from '@/actions'
import { SectionScrollButton } from '@/components/action'
import { FadeUpParagraphs } from '@/components/common'
import { TopPageMemberSection, TopPageProgramSection, TopPageSection } from '@/components/section'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'MeetRun | 全国1400ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
  openGraph: {
    images: '/image/common/top-main.jpg',
  },
}

const conceptParagraphs = [
  'MeetRunは',
  '世界一運動のハードルを下げる',
  'をコンセプトに',
  '全国1400ヶ所の公園や広場を',
  '"アウトドアフィットネスジム"',
  'として活用して',
  '様々なプログラムを提供する',
  '日本初のサービスです',
]

const benefitParagraphs = [
  'MeetRunでは',
  '登録しているメンバーの中から',
  '一緒に運動をしたい人を探して',
  'リクエストを送ることができます',
]

export default async function TopPage() {
  const currentUser = await getCurrentUser()
  const fetchPrograms = await getPrograms().then((res) => res.data)

  // プログラムが存在する場合はカテゴリーごとにソートして表示させる
  const programs = fetchPrograms ? fetchPrograms.sort((a, b) => (a.category < b.category ? 1 : -1)) : []

  return (
    <>
      {/* FirstView */}
      <TopPageSection isLogin={currentUser.success} />

      {/* ConceptSection */}
      <section className="relative h-svh w-full overflow-hidden" id="about">
        {/* Tips: videoの再生設定 */}
        <video
          playsInline
          muted
          autoPlay
          loop
          className="fixed -z-10 bg-fixed bg-center bg-cover top-0 object-cover h-screen w-full"
        >
          <source src="/video/running-city.mp4" />
        </video>
        <div className="absolute top-0 h-screen w-full bg-black/40" />
        <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center l-container">
          <div className="flex flex-col items-center gap-y-1 text-white tracking-[.25em] text-base sm:text-lg">
            <FadeUpParagraphs paragraphs={conceptParagraphs} />
          </div>
          <Button size={'sm'} variant={'transparent'} className="mt-8">
            <Link href="/gyms">ジムを探す</Link>
          </Button>
        </div>

        <SectionScrollButton label="MeetRun Program" target="program" />
      </section>

      <section className="relative h-[640px] w-full bg-white" id="program">
        <Suspense fallback={<div>Loading...</div>}>
          <TopPageProgramSection programs={programs} />
        </Suspense>
      </section>

      {/* Map | 仕様変更のためclose */}
      {/* <TopPageGymSection /> */}

      {/* Service | 仕様変更のためclose */}
      {/* <TopPageServiceSection /> */}

      {/* Tour */}
      {/* <TopPageTourSection /> */}

      {/* BenefitSection */}
      <section className="relative w-full py-40 overflow-hidden" id="benefit">
        <div className="absolute top-0 w-full py-40 bg-black/40" />
        <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center l-container">
          <div className="flex flex-col items-center gap-y-1 text-white tracking-[.25em] text-base sm:text-lg">
            <FadeUpParagraphs paragraphs={benefitParagraphs} />
          </div>
        </div>
      </section>

      {/* Member */}
      <section className="py-8 sm:py-16 bg-white">
        <Suspense fallback={<div>Loading...</div>}>
          <TopPageMemberSection />
        </Suspense>
      </section>
    </>
  )
}
