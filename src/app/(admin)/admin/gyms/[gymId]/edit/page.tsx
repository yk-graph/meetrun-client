export default function AdminGymEditPage({ params }: { params: { gymId: string } }) {
  const { gymId } = params

  return (
    <div>
      <h1>ジム編集</h1>
      <p>{gymId}を編集する</p>
    </div>
  )
}
