import * as React from 'react'
import { Html, Link, Tailwind } from '@react-email/components'

interface NewEntryProgramForUserProps {
  userName: string
  programTitle: string
}

const NewEntryProgramForUser = ({ userName, programTitle }: NewEntryProgramForUserProps) => {
  return (
    <Html lang="ja">
      <Tailwind>
        <div className="p-8">
          <p className="text-lg font-bold">ありがとうございます！{programTitle}のプログラムにエントリーしました！</p>
          <p className="underline">今後の流れについて</p>
          <ul>
            <ol>
              1. まだ参加していない方は{' '}
              <Link className="text-blue-500" href="https://www.facebook.com/groups/287124343237661" target="_blank">
                Facebookのグループ
              </Link>{' '}
              に参加していただきます。
            </ol>
            <ol>2. Facebookのグループ内</ol>
            <ol>
              3. 日時が確定したら
              <Link
                className="text-blue-500"
                href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/account/entry`}
                target="_blank"
              >
                こちらのページ
              </Link>
              に日程が表示されます。
            </ol>
            <ol>4. コンディションを整えて当日のプログラム開催日を迎えてください！</ol>
          </ul>
          <p>それでは、当日の{userName}さんのご参加を心よりお待ちしております！！</p>
        </div>
      </Tailwind>
    </Html>
  )
}

export default NewEntryProgramForUser
