import Link from 'next/link'

import { getUserByPasswordToken } from '@/actions'
import { PageContainer } from '@/components/container'
import { PasswordResetForm } from '@/components/form'
import { MainTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'

export default async function PasswordResetPage({ searchParams }: { searchParams: { token: string } }) {
  // Tips: パスワードリセットのトークンが有効かどうかをチェック
  const validUser = await getUserByPasswordToken(searchParams.token).then((res) => (res.success ? res.data : null))

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={'/image/common/entry-image.jpg'}
          title={'パスワード再設定'}
          containerPCHeight="sm"
        />
      }
    >
      {!searchParams.token ? (
        <div className="text-stone-500 text-center font-hPro6">
          <p>無効なリンクです</p>
          <p>もう一度メールアドレスを入力してパスワード再設定の手続きをしてください</p>
          <div className="mt-8">
            <Button>
              <Link href="/password-forget">パスワード再設定</Link>
            </Button>
          </div>
        </div>
      ) : !validUser ? (
        <div className="text-stone-500 text-center font-hPro6">
          <p>リンクの有効期間が切れています</p>
          <p>もう一度メールアドレスを入力してパスワード再設定の手続きをしてください</p>
          <div className="mt-8">
            <Button>
              <Link href="/password-forget">パスワード再設定</Link>
            </Button>
          </div>
        </div>
      ) : (
        <PasswordResetForm userId={validUser.id} />
      )}
    </PageContainer>
  )
}
