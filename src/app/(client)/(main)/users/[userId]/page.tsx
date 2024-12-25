import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'

import { getUserById } from '@/actions'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'

interface Props {
  params: { userId: string }
}

async function fetchUser(userId: string) {
  const result = await getUserById(userId)
  if (!result.success) return undefined
  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { userId } = params
  const user = await fetchUser(userId)

  if (!user) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: `MeetRun参加メンバー | ${user.name}`,
    description:
      'MeetRunhはランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
    openGraph: {
      images: ['/image/common/top-main.jpg', ...previousImages],
    },
  }
}

export default async function UserPage({ params }: Props) {
  const { userId } = params
  const user = await fetchUser(userId)

  if (!user) {
    notFound()
  }

  return (
    <PageContainer containerSize="md" topContent={'here is top content'}>
      <section>
        <Heading tag="h2" text="プログラム一覧" subText="MeetRun Programs" />
      </section>
    </PageContainer>
  )
}
