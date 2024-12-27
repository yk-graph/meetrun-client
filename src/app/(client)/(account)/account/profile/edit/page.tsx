import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getGymProgramsByUserId, getUserById } from '@/actions'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { AuthTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'

async function fetchUser(userId: string) {
  const result = await getUserById(userId)
  return result.data!
}

export default async function AccountProfileEditPage() {
  const currentUser = await getCurrentUser()

  if (!currentUser.data) {
    redirect('/')
  }

  const user = await fetchUser(currentUser.data.id)
  // まーしー名義のプログラムが死ぬほど多いので、まーしー名義のプログラムは表示しない
  const gymPrograms =
    user.id !== 'MKitamura' && (await getGymProgramsByUserId(user.id).then((res) => (res.success && res.data) || null))

  return (
    <PageContainer
      containerSize="sm"
      topContent={<AuthTopContent title={'ユーザー情報の更新'} description={`${user.name}さんの情報を更新します`} />}
    >
      <section>
        <Heading tag="h2" text="プロフィール" subText="Profile" noMargin />
        <div className="space-y-4">
          <p className="whitespace-pre-wrap leading-7">{user.profile}</p>

          <div className="w-full flex justify-center">
            <Button className="w-24">
              <Link href="/account/profile/edit">編集</Link>
            </Button>
          </div>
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
