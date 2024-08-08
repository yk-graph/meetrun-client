import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions/users'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'
import { ProfileEditRow, TextEditRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { Age, Gender, Job } from '@/enums'

const ProfilePage = async () => {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect('/')
  }

  return (
    <AccountPageContainer user={currentUser}>
      <section>
        <HeadingWithSubtitle heading="参加予定のプログラム" subTitle="Entry Program" />
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
      </section>
      <section>
        <HeadingWithSubtitle heading="所属しているジム" subTitle="Entry Gym" />
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
      </section>
      <section>
        <HeadingWithSubtitle heading="プロフィール" subTitle="Profie" />
        <div className="space-y-4">
          <ProfileEditRow label="性別" value={currentUser.gender ? Gender[currentUser.gender] : '未設定'} />
          <ProfileEditRow label="年齢" value={currentUser.age ? Age[currentUser.age] : '未設定'} />
          <ProfileEditRow
            label="職業"
            value={currentUser.jobs.length ? currentUser.jobs.map(({ jobId }) => Job[jobId]).join(', ') : '未設定'}
          />
          <ProfileEditRow label="活動エリア" value={currentUser.gender ? Gender[currentUser.gender] : '未設定'} />
          <ProfileEditRow label="プロフィール" value={currentUser.profile || '未設定'} />
        </div>
      </section>
      <section>
        <HeadingWithSubtitle heading="設定" subTitle="Settings" />
        <TextEditRow text="パスワード" />
      </section>
    </AccountPageContainer>
  )
}

export default ProfilePage
