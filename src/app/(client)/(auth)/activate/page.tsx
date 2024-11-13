import { redirect } from 'next/navigation'

import { updateActivate } from '@/actions/auth'
import { getUserByToken } from '@/actions/users'
import { PageContainer } from '@/components/container'
import { ActivateForm } from '@/components/form'
import { TopContent } from '@/components/template'
import { GetUserResult } from '@/types/user'

export default async function ActivatePage({ searchParams }: { searchParams: { token: string } }) {
  const { token } = searchParams
  const result: GetUserResult = await getUserByToken(token)

  // 既にアクティベートされているユーザーの場合は TOPページ にリダイレクト
  if (result.user?.isVerified) {
    redirect('/')
  }

  // 1.パラメーターのtokenが存在しないケース 2.トークンの有効期限が切れているケース 3.ユーザーのメールアドレスが一致しないケース は notFound にリダイレクト
  if (!result.success || !result.user) {
    redirect(`/activate/resend?token=${token}`)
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
      <section className="space-y-4">
        <h2 className="text-xl font-bold">ユーザー基本情報</h2>
        <ActivateForm userId={result.user.id} email={result.user.email} />
      </section>
    </PageContainer>
  )
}
