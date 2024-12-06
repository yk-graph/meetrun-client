interface Props {
  params: { gymId: string; programId: string }
}

export default async function GymProgramPage({ params }: Props) {
  return (
    <>
      <div>Now Building...!!</div>
      <div>ここでプログラムの詳細情報とエントリーができる</div>
    </>
  )
}
