'use client'

import { useMemo } from 'react'

import {
  ActiveAreaForm,
  AgeForm,
  GenderForm,
  JobForm,
  PasswordForm,
  ProfileForm,
  UserDataRow,
} from '@/components/profile'
import { Age, City, Gender, Job } from '@/enums'
import { useProfileEditModal } from '@/stores'
import type { Profile } from '@/types/profile'
import PasswordRow from '@/components/profile/base/password-row'

interface UserDataSectionProps {
  user: Profile
}

const UserDataSection = ({ user }: UserDataSectionProps) => {
  const profileEditModal = useProfileEditModal()

  const handleEditGender = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<GenderForm user={user} />)
  }

  const handleEditAge = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<AgeForm user={user} />)
  }

  const handleEditJobs = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<JobForm user={user} />)
  }

  const handleEditActiveAreas = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<ActiveAreaForm user={user} />)
  }

  const handleEditProfile = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<ProfileForm user={user} />)
  }

  const handleEditPassword = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<PasswordForm user={user} />)
  }

  const displayJobs = useMemo(() => {
    return user.jobs ? user.jobs.map((job) => Job[job.jobId]).join(', ') : ''
  }, [user.jobs])

  const displayActiveAreas = useMemo(() => {
    return user.activeAreas ? user.activeAreas.map((area) => City[area.cityId]).join(', ') : ''
  }, [user.activeAreas])

  return (
    <section className="flex flex-col gap-y-4 pt-32">
      <UserDataRow label="性別" value={user.gender ? Gender[user.gender] : ''} onClick={handleEditGender} />
      <UserDataRow label="年齢" value={user.age ? Age[user.age] : ''} onClick={handleEditAge} />
      <UserDataRow label="職業" value={displayJobs} onClick={handleEditJobs} />
      <UserDataRow label="活動エリア" value={displayActiveAreas} onClick={handleEditActiveAreas} />
      <UserDataRow label="プロフィール" value={user.profile || ''} onClick={handleEditProfile} />
      <PasswordRow label="パスワード" onClick={handleEditPassword} />
    </section>
  )
}

export default UserDataSection
