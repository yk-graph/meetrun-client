export default async function AdminGymEditPage({ params }: { params: { gymId: string } }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム編集</h1>
      <p>{params.gymId}</p>
    </section>
  )
}
