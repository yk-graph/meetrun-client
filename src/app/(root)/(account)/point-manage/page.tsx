import { auth } from '@/lib/auth'
import { getUserById } from '@/services/user'

export default async function PointManagePage() {
  const session = await auth()
  const user = session && (await getUserById(session.user.id)) // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがnullの場合は考慮しない

  if (!user) {
    throw new Error('ユーザーの情報が取得できませんでした')
  }

  return (
    <>
      <h1 className="absolite pt-80">ポイント管理ページ</h1>
    </>
  )
}
