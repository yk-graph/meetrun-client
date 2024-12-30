import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'

import { getCurrentUser, getGymProgramsByUserId, getUserById } from '@/actions'
import { RunningRequestButton } from '@/components/action'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { UserTopContent } from '@/components/template'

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
  const user = await fetchUser(userId) // ページで表示されているユーザーの情報
  const currentUser = await getCurrentUser().then((res) => (res.success && res.data) || null) // ログインユーザーの情報

  if (!user) {
    notFound()
  }

  // まーしー名義のプログラムが死ぬほど多いので、まーしー名義のプログラムは表示しない
  const gymPrograms =
    userId !== 'MKitamura' && (await getGymProgramsByUserId(userId).then((res) => (res.success && res.data) || null))

  return (
    <PageContainer containerSize="sm" topContent={<UserTopContent user={user} />}>
      <section>
        <Heading tag="h2" text="プロフィール" subText="Profile" noMargin />
        <div className="space-y-4">
          <p className="whitespace-pre-wrap leading-7">{user.profile}</p>
          {user.requireMatching && (
            <div className="flex justify-center">
              <RunningRequestButton
                senderId={currentUser?.id}
                senderName={currentUser?.name}
                receiverId={userId}
                receiverName={user.name!}
              />
            </div>
          )}
        </div>
      </section>

      {gymPrograms && (
        <section>
          <Heading tag="h2" text="提供しているプログラム" subText="Created Program" />
          <GridContainer minmax={360} gap={4}>
            {gymPrograms.map(({ gymId, programId, gym, program }) => (
              <ProgramIndexCard
                key={program.id}
                program={program}
                href={`/gyms/${gymId}/${programId}`}
                displayGymName={gym.name}
              />
            ))}
          </GridContainer>
        </section>
      )}
    </PageContainer>
  )
}
