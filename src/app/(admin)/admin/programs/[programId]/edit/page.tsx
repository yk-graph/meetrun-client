export default function AdminProgramEditPage({ params }: { params: { programId: string } }) {
  const { programId } = params

  return (
    <div>
      <h1>プログラム編集</h1>
      <p>{programId}を編集する</p>
    </div>
  )
}
