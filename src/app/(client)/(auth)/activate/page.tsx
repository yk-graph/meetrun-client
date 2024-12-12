import { redirect } from 'next/navigation'

import { getUserByToken } from '@/actions'
import { PageContainer } from '@/components/container'
import { ActivateForm } from '@/components/form'
import { AuthTopContent } from '@/components/template'
import { GetUserResult } from '@/types'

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

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <AuthTopContent
          title="MeetRunにようこそ"
          description={`ユーザーの有効化に成功しました！\n下記の項目を入力してユーザー情報の登録をしてください！`}
        />
      }
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold">ユーザー基本情報</h2>
        <p className="text-sm">
          更に情報を入力したい場合は、メニューから「アカウント」を選択し「プロフィールの更新」画面から行ってください。
        </p>
        <ActivateForm userId={result.user.id} email={result.user.email} token={token} />
      </section>
    </PageContainer>
  )
}
