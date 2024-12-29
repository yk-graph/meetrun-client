import { redirect } from 'next/navigation'

import { getCurrentUser, getGymProgramsByUserId, getNotices, getUserById } from '@/actions'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { AccountTopContent } from '@/components/template'

async function fetchUser() {
  const currentUser = await getCurrentUser()
  if (!currentUser.success || !currentUser.data) {
    redirect('/')
  }

  const user = await getUserById(currentUser.data.id).then((res) => res.data)
  if (!user) {
    redirect('/')
  }

  return user
}

export default async function AccountNoticePage() {
  const user = await fetchUser()
  const notices = await getNotices(user.id).then((res) => (res.success ? res.data : null))

  // まーしー名義のプログラムが死ぬほど多いので、まーしー名義のプログラムは表示しない
  const gymPrograms =
    user &&
    user.id !== 'MKitamura' &&
    (await getGymProgramsByUserId(user.id).then((res) => (res.success && res.data) || null))

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <AccountTopContent
          coverImage={'/image/common/notice-image.jpg'}
          title="お知らせ一覧"
          subText={`プログラムへのエントリーやキャンセル\nランニングマッチのリクエストや承認など\nお知らせがあった場合に表示されます`}
        />
      }
    >
      {/* プログラム一覧 */}
      {notices ? (
        <section>
          <Heading tag="h2" text="提供しているプログラム" subText="Created Program" />
          <GridContainer minmax={360} gap={4}>
            {notices.map((notice) => (
              <div key={notice.id}>{notice.title}</div>
            ))}
          </GridContainer>
        </section>
      ) : (
        <p>お知らせはありません</p>
      )}
    </PageContainer>
  )
}
