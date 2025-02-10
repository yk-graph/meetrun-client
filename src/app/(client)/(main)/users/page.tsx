import type { Metadata } from 'next'
import { Suspense } from 'react'

import { OpenModalButton } from '@/components/action'
import { LoadingDot } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { UserIndexSearchParams } from '@/types'

import UserIndexSection from './_server/user-index-section'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | メンバー一覧',
  description:
    'ミートランでは気になったメンバーに対して「一緒に走りたい」のリクエストを送ることができます。メンバー一覧から気になるメンバーを見つけて、一緒に走りましょう。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/meet-1.jpg' },
}

export default async function UsersPage({ searchParams }: { searchParams: Promise<UserIndexSearchParams> }) {
  const searchParamsProps = await searchParams

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={'/image/common/meet-1.jpg'}
          title={'メンバー一覧'}
          bottomContents={<OpenModalButton label="条件で絞り込む" variant={'transparent'} modalKey={'users'} />}
        />
      }
    >
      <Suspense fallback={<LoadingDot />}>
        <UserIndexSection searchParams={searchParamsProps} />
      </Suspense>
    </PageContainer>
  )
}
