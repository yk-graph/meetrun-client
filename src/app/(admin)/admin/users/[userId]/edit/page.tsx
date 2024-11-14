export default function AdminUserEditPage({ params }: { params: { userId: string } }) {
  const { userId } = params

  return (
    <div>
      <h1>ユーザー編集</h1>
      <p>{userId}を編集する</p>
    </div>
  )
}
