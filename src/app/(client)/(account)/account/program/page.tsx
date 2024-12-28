import { redirect } from 'next/navigation'

import { getCurrentUser, getGymProgramsByUserId, getUserById } from '@/actions'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { AccountTopContent } from '@/components/template'

async function fetchUser(userId: string) {
  const result = await getUserById(userId)
  if (!result.success) return undefined
  return result.data
}

export default async function AccountProgramPage() {
  const currentUser = await getCurrentUser().then((res) => res.data)

  if (!currentUser) {
    redirect('/')
  }

  const user = await fetchUser(currentUser.id)

  // まーしー名義のプログラムが死ぬほど多いので、まーしー名義のプログラムは表示しない
  const gymPrograms =
    user &&
    user.id !== 'MKitamura' &&
    (await getGymProgramsByUserId(user.id).then((res) => (res.success && res.data) || null))

  return (
    <PageContainer
      containerSize="sm"
      topContent={<AccountTopContent coverImage={'/image/common/fitness-2.jpg'} title="作成したプログラム" />}
    >
      {/* タブ */}
      {/* <section className="border-b border-slate-300 sm:-my-10 p-2">
        <div className="flex items-center overflow-x-scroll">
          <Link href="/account/entry">
            <button className={cn('text-sm text-slate-500 w-32 text-left', isEmpty && 'font-bold')}>
              エントリー中
            </button>
          </Link>
          <Link href="/account/entry?isHistory=true">
            <button className={cn('text-sm text-slate-500 w-32 text-left', isHistory && 'font-bold')}>
              過去エントリー
            </button>
          </Link>
          <Link href="/account/entry?isCancel=true">
            <button className={cn('text-sm text-slate-500 w-32 text-left', isCancel && 'font-bold')}>
              キャンセル済み
            </button>
          </Link>
        </div>
      </section> */}

      {/* プログラム一覧 */}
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
