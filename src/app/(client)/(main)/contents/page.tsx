import type { Metadata } from 'next'
import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { ContentIndexSearchParams } from '@/types'

import ContentResultSection from './_server/content-result-section'
import { OpenModalButton } from '@/components/action'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | アウトドアフィットネス ミートラン プログラム一覧',
  description:
    'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/fitness-0.jpg' },
}

export default async function ContentsPage({ searchParams }: { searchParams: Promise<ContentIndexSearchParams> }) {
  const searchParamsProps = await searchParams

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={'/image/common/fitness-1.jpg'}
          title={'プログラム'}
          bottomContents={<OpenModalButton label="プログラムを探す" variant={'transparent'} modalKey="contents" />}
        />
      }
    >
      <Suspense fallback={<LoadingDot />}>
        <ContentResultSection searchParams={searchParamsProps} />
      </Suspense>
    </PageContainer>
  )
}
