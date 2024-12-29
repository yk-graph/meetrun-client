import { redirect } from 'next/navigation'

import { getCurrentUser, getGymProgramsByUserId, getNotices, getUserById } from '@/actions'
import { PageContainer } from '@/components/container'
import { NoticeRow } from '@/components/row'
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
          <div className="space-y-2">
            {notices.map((notice) => (
              <NoticeRow key={notice.id} notice={notice} />
            ))}
          </div>
        </section>
      ) : (
        <p>お知らせはありません</p>
      )}
    </PageContainer>
  )
}
