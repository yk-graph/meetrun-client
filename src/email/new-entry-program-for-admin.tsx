import * as React from 'react'
import { Html, Link, Tailwind } from '@react-email/components'

interface NewEntryProgramForAdminProps {
  userId: string
  userName: string
  programId: string
  programTitle: string
  entryId: string
}

const NewEntryProgramForAdmin = ({
  userId,
  userName,
  programId,
  programTitle,
  entryId,
}: NewEntryProgramForAdminProps) => {
  return (
    <Html lang="ja">
      <Tailwind>
        <div className="p-8">
          <p className="text-lg font-bold">{programTitle}にエントリーがありました！</p>
          <p>
            エントリーされたプログラム：
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/programs/${programId}`}
              target="_blank"
            >
              {programTitle}
            </Link>
          </p>
          <p>
            エントリーしたユーザー：
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/users/${userId}`}
              target="_blank"
            >
              {userName}さん
            </Link>
          </p>

          <p>【今後の流れについて】</p>
          <p>
            <Link className="text-blue-500" href="https://www.facebook.com/groups/287124343237661" target="_blank">
              Facebookのグループ
            </Link>{' '}
            でエントリーしたユーザーと連絡を取り合ってください。
          </p>
          <p>
            日程が決まったら
            <Link
              className="text-blue-500"
              href={`${process.env.NEXT_PUBLIC_DOMAIN_URL}/admin/entries/programs?entryId=${entryId}`}
              target="_blank"
            >
              管理画面
            </Link>{' '}
            から日程とステータスを更新してください。
          </p>
        </div>
      </Tailwind>
    </Html>
  )
}

export default NewEntryProgramForAdmin
