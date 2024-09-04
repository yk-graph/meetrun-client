import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions/users'
import { HeadingWithSubtitle } from '@/components/common'
import { ProfilePageContainer } from '@/components/container'
import {
  UpdateActiveAreaForm,
  UpdateAgeForm,
  UpdateCompanyForm,
  UpdateGenderForm,
  UpdateJobForm,
  UpdatePositionForm,
  UpdateProfileForm,
} from '@/components/form'
import { ProfileEditRow, TextEditRow } from '@/components/row'
import { Age, City, Gender, Job, Prefecture } from '@/enums'

const ProfilePage = async () => {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect('/')
  }

  return (
    <ProfilePageContainer user={currentUser}>
      <section>
        <HeadingWithSubtitle heading="プロフィール" subTitle="Profie" />
        <div className="space-y-4">
          <ProfileEditRow
            label="性別"
            value={currentUser.gender ? Gender[currentUser.gender] : '未設定'}
            modalContent={<UpdateGenderForm gender={currentUser.gender ? Gender[currentUser.gender] : undefined} />}
          />
          <ProfileEditRow
            label="年齢"
            value={currentUser.age ? Age[currentUser.age] : '未設定'}
            modalContent={<UpdateAgeForm age={currentUser.age ? Age[currentUser.age] : undefined} />}
          />
          <ProfileEditRow
            label="職業"
            value={currentUser.jobs.length ? currentUser.jobs.map(({ jobId }) => Job[jobId]).join(', ') : '未設定'}
            modalContent={
              <UpdateJobForm jobs={currentUser.jobs ? currentUser.jobs.map((job) => Job[job.jobId]) : undefined} />
            }
          />
          <ProfileEditRow
            label="活動エリア"
            value={
              currentUser.activeAreas.length
                ? currentUser.activeAreas.map((area) => City[area.cityId]).join(', ')
                : '未設定'
            }
            modalContent={<UpdateActiveAreaForm activeAreas={currentUser.activeAreas} />}
          />
          <ProfileEditRow
            label="プロフィール"
            value={currentUser.profile || '未設定'}
            modalContent={<UpdateProfileForm profile={currentUser.profile || ''} />}
          />
          <ProfileEditRow
            label="所属組織"
            value={currentUser.company || '未設定'}
            modalContent={<UpdateCompanyForm company={currentUser.company || ''} />}
          />
          <ProfileEditRow
            label="役職"
            value={currentUser.position || '未設定'}
            modalContent={<UpdatePositionForm position={currentUser.position || ''} />}
          />
        </div>
      </section>

      <section>
        <HeadingWithSubtitle heading="設定" subTitle="Settings" />
        <TextEditRow text="パスワード" />
      </section>
    </ProfilePageContainer>
  )
}

export default ProfilePage
