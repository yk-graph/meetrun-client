'use client'

import { User } from '@prisma/client'

import { useProfileEditModal } from '@/stores'
import { UserDataRow } from '@/components/profile'

interface UserDataSectionProps {
  user: User
}

const UserDataSection = ({ user }: UserDataSectionProps) => {
  const profileEditModal = useProfileEditModal()

  const handleEditGender = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<div>性別編集フォーム</div>)
  }

  const handleEditAge = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<div>年齢編集フォーム</div>)
  }

  const handleEditJobs = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<div>職業編集フォーム</div>)
  }

  const handleEditActiveAreas = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<div>活動エリア編集フォーム</div>)
  }

  const handleEditProfile = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<div>性別編集フォーム</div>)
  }

  return (
    <section className="flex flex-col gap-y-4 pt-32">
      <UserDataRow label="性別" value="男性" onClick={handleEditGender} />
      <UserDataRow label="年齢" value="20代" onClick={handleEditAge} />
      <UserDataRow label="職業" value="会社員" onClick={handleEditJobs} />
      <UserDataRow label="活動エリア" value="東京都" onClick={handleEditActiveAreas} />
      <UserDataRow
        label="プロフィール"
        value="ほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげほげ"
        onClick={handleEditProfile}
      />
    </section>
  )
}

export default UserDataSection
