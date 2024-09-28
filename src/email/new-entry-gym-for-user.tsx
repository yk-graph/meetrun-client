import * as React from 'react'
import { Html, Link, Tailwind } from '@react-email/components'

interface NewEntryGymForUserProps {
  userName: string
  gymName: string
}

const NewEntryGymForUser = ({ userName, gymName }: NewEntryGymForUserProps) => {
  return (
    <Html lang="ja">
      <Tailwind>
        <div className="p-8">
          <p className="text-lg font-bold">ありがとうございます！MeetRun{gymName}のプログラムにエントリーしました！</p>
          <p>【今後の流れについて】</p>
          <p>
            1. まだ参加していない方は{' '}
            <Link className="text-blue-500" href="https://www.facebook.com/groups/287124343237661" target="_blank">
              Facebookのグループ
            </Link>{' '}
            に参加していただきます。
            <br />
            2. Facebookのグループ内で、ジムのスタッフと <span className="font-bold">参加する日時</span>{' '}
            <span className="font-bold">集合場所</span> <span className="font-bold">集合時間</span> を決めてください。
            <br />
            3. 日時が確定したら
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/account/entry`}
              target="_blank"
            >
              こちらのページ
            </Link>
            に日程が表示されます。
            <br />
            4. コンディションを整えて当日のプログラム開催日を迎えてください！
          </p>
          <p>それでは、当日の{userName}さんのご参加を心よりお待ちしております！！</p>
        </div>
      </Tailwind>
    </Html>
  )
}

export default NewEntryGymForUser
