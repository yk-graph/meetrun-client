import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RunningMatchButton } from '@/components/action'
import { PageContainer } from '@/components/container'
import { UserTopContent } from '@/components/template'
import { type UserResponse } from '@/types'

import UserInfoSection from './_server/user-info-section'
import { auth } from '@/lib/auth'

interface Props {
  params: { userId: string }
}

async function fetchUser(userId: string): Promise<UserResponse | null> {
  const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : null
}

// metadataを生成する関数
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const user = await fetchUser(params.userId)

  return {
    title: 'MeetRunのメンバー情報',
    description:
      'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
    keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
    openGraph: {
      images: [
        {
          url: `${process.env.API_URL}/og?name=${user?.name}&company=${user?.company}&avatarUrl=${user?.avatarUrl}`,
          alt: `${user?.name}`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: user?.requireMatching ? `${user?.name}さんと一緒に走る` : `${user?.name}さんのプロフィール`,
      description:
        user?.profile ||
        'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
      images: [
        {
          url: `${process.env.API_URL}/og?name=${user?.name}&company=${user?.company}&avatarUrl=${user?.avatarUrl}`,
          alt: `${user?.name}`,
        },
      ],
    },
  }
}

export default async function UserDetailPage({ params }: Props) {
  const user = await fetchUser(params.userId)
  const session = await auth()
  const isLogin = !!session?.user

  if (!user) notFound()

  return (
    <PageContainer containerSize="sm" topContent={<UserTopContent user={user} />}>
      <UserInfoSection user={user} />

      {/* エントリーボタン */}
      {user.requireMatching && (
        <RunningMatchButton
          text="この人と一緒に走る"
          isLogin={isLogin}
          userId={session?.user?.id}
          targetId={params.userId}
          className="fixed z-30 inset-x-0 mx-auto h-fit w-fit bottom-8"
        />
      )}
    </PageContainer>
  )
}
