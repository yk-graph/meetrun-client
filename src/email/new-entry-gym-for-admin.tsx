import * as React from 'react'
import { Html } from '@react-email/components'

interface NewEntryGymForAdminProps {
  userName: string
  gymName: string
}

const NewEntryGymForAdmin = ({ userName, gymName }: NewEntryGymForAdminProps) => {
  return (
    <Html lang="ja">
      <h1 className="text-lg">{`MeetRun${gymName}のプログラムにエントリーがありました！`}</h1>
      <p>エントリーしたジム：MeetRun{gymName}</p>
      <p>エントリーしたユーザー：{userName}さん</p>
    </Html>
  )
}

export default NewEntryGymForAdmin
