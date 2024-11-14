export default function AdminUserPaymentPage({ params }: { params: { userId: string } }) {
  const { userId } = params

  return (
    <div>
      <h1>ユーザーの支払い履歴関連</h1>
      <p>{userId}の支払い履歴をテーブルで表示する</p>
    </div>
  )
}
