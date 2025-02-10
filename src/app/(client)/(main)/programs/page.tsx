import type { Metadata } from 'next'
import { Suspense } from 'react'

import { OpenModalButton } from '@/components/action'
import { LoadingDot } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { ProgramIndexSearchParams } from '@/types'

import ProgramIndexSection from './_server/program-index-section'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | プログラム一覧',
  description:
    'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/fitness-0.jpg' },
}

export default async function ProgramsPage({ searchParams }: { searchParams: Promise<ProgramIndexSearchParams> }) {
  const searchParamsProps = await searchParams

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={'/image/common/fitness-0.jpg'}
          title={'プログラム一覧'}
          bottomContents={<OpenModalButton label="条件で絞り込む" variant={'transparent'} modalKey={'programs'} />}
        />
      }
    >
      <Suspense fallback={<LoadingDot />}>
        <ProgramIndexSection searchParams={searchParamsProps} />
      </Suspense>
    </PageContainer>
  )
}
