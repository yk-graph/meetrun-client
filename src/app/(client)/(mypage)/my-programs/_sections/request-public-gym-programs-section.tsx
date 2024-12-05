import { MyProgramCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GymProgramResult } from '@/types'

interface Props {
  programs: GymProgramResult[]
}

export const RequestPublicGymProgramsSection = ({ programs }: Props) => {
  return (
    <section id="request">
      <Heading tag="h2" text="公開中のリクエストプログラム" subText="Request Program" />
      <div className="space-y-4">
        {programs.map(({ gym, program }) => (
          <MyProgramCard
            key={program.id}
            imageUrl={program.imageUrl}
            imageAlt={program.title}
            title={program.title}
            gymName={gym.name}
            schedule="リクエスト受付中！"
          />
        ))}
      </div>
    </section>
  )
}
