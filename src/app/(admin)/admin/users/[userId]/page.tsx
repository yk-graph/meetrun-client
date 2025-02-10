interface Props {
  params: { userId: string }
}

export default async function AdminUserDetailPage({ params }: Props) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg">ユーザー詳細</h1>
      <p>ユーザーID: {params.userId}</p>
    </section>
  )
}
