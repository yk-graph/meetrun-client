import * as React from 'react'
import { Html, Link, Tailwind } from '@react-email/components'

interface NewMatchRequestForUserProps {
  senderId: string
  senderName: string
  receiverName: string
}

const NewMatchRequestForUser = ({ senderId, senderName, receiverName }: NewMatchRequestForUserProps) => {
  return (
    <Html lang="ja">
      <Tailwind>
        <div className="p-8">
          <p className="text-sm text-slate-500 font-bold py-2">※このメールは送信専用です</p>
          <p className="text-lg font-bold">{senderName}さんより「一緒に運動したい」とリクエストがありました！</p>
          <p>
            {senderName}さんの
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/users/${senderId}`}
              target="_blank"
            >
              プロフィールページ
            </Link>
          </p>

          <p>【今後の流れについて】</p>
          <p>
            1. リクエストに対して「承認」もしくは「保留」の選択を
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/account/request`}
              target="_blank"
            >
              こちらのページ
            </Link>{' '}
            より選択してください。
            <br />
            2.
            「承認」を選択した場合、MeetRun運営側で作成するチャットルームで連絡を取り合っていただき、具体的な日時や場所を決めていただきます。
            <br />
            3. コンディションを整えて当日を迎えてください！
          </p>
          <p>それでは、当日の{receiverName}さんのご参加を心よりお待ちしております！！</p>
        </div>
      </Tailwind>
    </Html>
  )
}

export default NewMatchRequestForUser
