import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getGymProgramsByUserId, getUserById } from '@/actions'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { HeadingRowWithUnderline } from '@/components/row'
import { UserTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'
import { AGE, GENDER, JOB } from '@/constants'
import { convertActiveAreaToDisplayText } from '@/utils'

async function fetchUser(userId: string) {
  const result = await getUserById(userId)
  return result.data!
}

export default async function AccountMyPage() {
  const currentUser = await getCurrentUser()

  if (!currentUser.data) {
    redirect('/')
  }

  const user = await fetchUser(currentUser.data.id)
  const requireMatchingStatus = user.requireMatching ? 'ON' : 'OFF'

  return (
    <PageContainer containerSize="sm" topContent={<UserTopContent user={user} />}>
      <section>
        <Heading
          tag="h2"
          text="ユーザー情報"
          subText="User Profile"
          linkButton={
            <Button size={'sm'}>
              <Link href="/account/mypage/edit">編集</Link>
            </Button>
          }
        />
        <div className="space-y-4">
          <HeadingRowWithUnderline title="登録名" content={user.name || '未設定'} />
          <HeadingRowWithUnderline title="メールアドレス" content={user.email} />
          <HeadingRowWithUnderline title="年齢" content={user.age ? AGE[user.age] : '未設定'} />
          <HeadingRowWithUnderline title="性別" content={user.gender ? GENDER[user.gender] : '未設定'} />
          <HeadingRowWithUnderline title="職業" content={user.job ? JOB[user.job] : '未設定'} />
          <HeadingRowWithUnderline
            title="活動エリア"
            content={user.activeAreas ? convertActiveAreaToDisplayText(user.activeAreas) : '未設定'}
          />
          <HeadingRowWithUnderline title="プロフィール" content={user.profile || '未設定'} />
          <HeadingRowWithUnderline title="所属会社" content={user.company || '未設定'} />
          <HeadingRowWithUnderline title="役職" content={user.position || '未設定'} />
          <HeadingRowWithUnderline
            title="マッチ"
            content={`ランニングマッチ機能 : ${requireMatchingStatus}\n*「一緒に運動しましょう」のリクエストを受けるかどうかの設定`}
          />
        </div>
      </section>
    </PageContainer>
  )
}
