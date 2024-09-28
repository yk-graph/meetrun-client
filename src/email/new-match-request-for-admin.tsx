import * as React from 'react'
import { Html, Link, Tailwind } from '@react-email/components'

interface NewMatchRequestForAdminProps {
  senderId: string
  senderName: string
  receiverId: string
  receiverName: string
}

const NewMatchRequestForAdmin = ({ senderId, senderName, receiverId, receiverName }: NewMatchRequestForAdminProps) => {
  return (
    <Html lang="ja">
      <Tailwind>
        <div className="p-8">
          <p className="text-lg font-bold">
            {senderName}さんから{receiverName}さんへ「一緒に運動したい」のリクエストがありました！
          </p>
          <p>
            リクエストを送ったユーザー：
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/users/${senderId}`}
              target="_blank"
            >
              {senderName}さん
            </Link>
          </p>
          <p>
            リクエストを受け取ったユーザー：
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/users/${receiverId}`}
              target="_blank"
            >
              {receiverName}さん
            </Link>
          </p>

          <p>【今後の流れについて】</p>
          <p>{receiverName}さんがリクエストを承認するのをお待ちください。</p>
          <p>
            {receiverName}さんがリクエストを承認した場合、MeetRun運営・{senderName}さん・{receiverName}
            さんの3名でグループチャットを作成してください
          </p>
          <p>チャット内で、具体的な日時や場所などを決めてくだしあ</p>
        </div>
      </Tailwind>
    </Html>
  )
}

export default NewMatchRequestForAdmin
