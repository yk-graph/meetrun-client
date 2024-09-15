import { notFound } from 'next/navigation'

import { getMatchStatus } from '@/actions/match'
import { getCurrentUser, getUserById } from '@/actions/users'
import { MatchRequestButton } from '@/components/action-button'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'
import { DetailRow } from '@/components/row'
import { Age, City, Gender, Job } from '@/enums'

const UserPage = async ({ params }: { params: { userId: string } }) => {
  const currentUser = await getCurrentUser()
  const user = await getUserById(params.userId)
  const matchStatus = await getMatchStatus(params.userId)

  if (!user) {
    return notFound()
  }

  return (
    <AccountPageContainer user={user}>
      {currentUser?.id !== user.id && // 自分のページの場合はマッチング機能を表示しない
        user.requireMatching && ( // マッチング機能をユーザーが設定している場合は表示させる
          <section>
            <HeadingWithSubtitle heading="この人と運動したい！" subTitle="Running Request" />
            <div className="space-y-1 bg-primary/10 p-4 rounded-md mb-4">
              <p className="text-sm font-bold">
                気になったユーザーに対して、一緒に運動することをリクエストできる機能です。
              </p>
              <p className="text-sm font-bold">
                リクエストが承認されると、MeetRun運営・リクエストしたユーザー・承認したユーザーが利用できるチャットルームに招待します。
              </p>
            </div>
            <MatchRequestButton targetUserId={user.id} isLogin={!!currentUser} matchStatus={matchStatus} />
          </section>
        )}

      <section>
        <HeadingWithSubtitle heading="プロフィール" subTitle="Profie" />
        <div className="space-y-4">
          <DetailRow label="性別" value={user.gender ? Gender[user.gender] : '未設定'} />
          <DetailRow label="年齢" value={user.age ? Age[user.age] : '未設定'} />
          <DetailRow
            label="職業"
            value={user.jobs.length ? user.jobs.map(({ jobId }) => Job[jobId]).join(', ') : '未設定'}
          />
          <DetailRow
            label="活動エリア"
            value={user.activeAreas.length ? user.activeAreas.map((area) => City[area.cityId]).join(', ') : '未設定'}
          />
          <DetailRow label="所属組織" value={user.company || '未設定'} />
          <DetailRow label="役職" value={user.position || '未設定'} />
          <DetailRow label="プロフィール" value={user.profile || '未設定'} />
        </div>
      </section>
    </AccountPageContainer>
  )
}

export default UserPage
