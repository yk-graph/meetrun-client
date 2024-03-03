'use client'

import { User } from '@prisma/client'

import { useProfileEditModal } from '@/stores'
import { AgeForm, UserDataRow } from '@/components/profile'
import { GenderForm } from '@/components/profile'
import { Age, Gender } from '@/enums'

interface UserDataSectionProps {
  user: User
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

  return (
    <section className="flex flex-col gap-y-4 pt-32">
      <UserDataRow label="性別" value={user.gender ? Gender[user.gender] : ''} onClick={handleEditGender} />
      <UserDataRow label="年齢" value={user.age ? Age[user.age] : ''} onClick={handleEditAge} />
      <UserDataRow label="職業" value="会社員" onClick={handleEditJobs} />
      <UserDataRow label="活動エリア" value="東京都" onClick={handleEditActiveAreas} />
      <UserDataRow label="プロフィール" value="ほげほげ" onClick={handleEditProfile} />
    </section>
  )
}

export default UserDataSection
