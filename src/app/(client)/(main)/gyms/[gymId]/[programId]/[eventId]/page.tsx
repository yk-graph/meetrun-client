interface Props {
  params: { gymId: string; programId: string }
}

export default async function GymEventPage({ params }: Props) {
  return (
    <>
      <div>Now Building...!!</div>
      <div>プログラムの開催が決定していて、プログラムの主催者とユーザーとがチャットができる</div>
    </>
  )
}
