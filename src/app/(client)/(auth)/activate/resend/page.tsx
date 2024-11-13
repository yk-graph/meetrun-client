import { redirect } from 'next/navigation'

import { getUserByToken } from '@/actions/users'
import { PageContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { GetUserResult } from '@/types/user'

export default async function ResendPage({ searchParams }: { searchParams: { token: string } }) {
  const { token } = searchParams
  const result: GetUserResult = await getUserByToken(token)

  // 既にアクティベートされているユーザーの場合は TOPページ にリダイレクト
  if (result.user?.isVerified) {
    redirect('/')
  }

  return (
    <PageContainer size="sm">
      <div className="h-40 sm:h-[480px] flex justify-center items-center flex-col gap-y-4">
        <h2 className="text-2xl font-bold">ユーザーの有効化に失敗しました</h2>
        <p>メールを受信してから24時間以内にユーザーの有効化を行ってください</p>
        <Button size={'sm'}>再度メールを送信する</Button>
      </div>
    </PageContainer>
  )
}
