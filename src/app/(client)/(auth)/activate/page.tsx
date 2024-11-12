import { notFound } from 'next/navigation'

import { getUserByToken, updateActivate } from '@/actions/users'
import { PageContainer } from '@/components/container'
import { TopContent } from '@/components/template'
import { GetUserResult } from '@/types/user'

export default async function ActivatePage({ searchParams }: { searchParams: { token: string } }) {
  const { token } = searchParams
  const result: GetUserResult = await getUserByToken(token)

  if (!result.success || !result.user) {
    notFound()
  }

  // ユーザーのアクティベート化
  await updateActivate(result.user.id, token)

  return (
    <PageContainer
      size="sm"
      topContent={
        <TopContent
          title="MeetRunにようこそ"
          description={`ユーザーの有効化に成功しました！\n下記の項目を入力してユーザー情報の登録をしてください！`}
        />
      }
    >
      <section className="h-80">{result.user.email}</section>
    </PageContainer>
  )
}
