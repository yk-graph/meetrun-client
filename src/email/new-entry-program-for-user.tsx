import * as React from 'react'
import { Html, Link, Tailwind } from '@react-email/components'

interface NewEntryProgramForUserProps {
  userName: string
  programId: string
  programTitle: string
}

const NewEntryProgramForUser = ({ userName, programId, programTitle }: NewEntryProgramForUserProps) => {
  return (
    <Html lang="ja">
      <Tailwind>
        <div className="p-8">
          <p className="text-lg font-bold">ありがとうございます！{programTitle}にエントリーしました！</p>
          <p>【今後の流れについて】</p>
          <p>
            1.{' '}
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/programs/${programId}`}
              target="_blank"
            >
              プログラムの詳細ページ
            </Link>{' '}
            より、プログラムの詳細をご確認ください。
            <br />
            2. プログラムについてご質問がある場合は、
            <Link className="text-blue-500" href="https://www.facebook.com/groups/287124343237661" target="_blank">
              Facebookのグループ
            </Link>{' '}
            からプログラムの主催者に直接ご連絡ください。
            <br />
            3. コンディションを整えて当日のプログラム開催日を迎えてください！
          </p>
          <p>それでは、当日の{userName}さんのご参加を心よりお待ちしております！！</p>
        </div>
      </Tailwind>
    </Html>
  )
}

export default NewEntryProgramForUser
