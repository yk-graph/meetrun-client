import * as React from 'react'
import { Html } from '@react-email/components'

interface NewEntryGymForUserProps {
  userName: string
  gymName: string
}

const NewEntryGymForUser = ({ userName, gymName }: NewEntryGymForUserProps) => {
  return (
    <Html lang="ja">
      <h1 className="text-lg">{`MeetRun${gymName}のプログラムにエントリーしました！`}</h1>
      <p className="underline">今後の流れについて</p>
      <ul>
        <ol>
          ジムのスタッフと参加する日時と集合場所・集合時間を決めてください！
          <br />
          ※連絡はFacebookグループ上でやり取りしていただきます。
        </ol>
        <ol>日時が確定したら、メニューの「エントリー管理」に日程が表示されます。</ol>
        <ol>コンディションを整えて当日のプログラム開催日を迎えてください！</ol>
      </ul>
      <p>当日の{userName}さんのご参加を心よりお待ちしております！！</p>
    </Html>
  )
}

export default NewEntryGymForUser
