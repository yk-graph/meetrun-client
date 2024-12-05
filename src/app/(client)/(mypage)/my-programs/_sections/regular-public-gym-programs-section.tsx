import { RegularProgramEllipsisButton } from '@/components/action'
import { MyProgramCard } from '@/components/card'
import { Heading } from '@/components/common'
import { WEEKDAY } from '@/constants'
import { GymProgramResult } from '@/types'

interface Props {
  programs: GymProgramResult[]
}

export const RegularPublicGymProgramsSection = ({ programs }: Props) => {
  return (
    <section id="regular">
      <Heading tag="h2" text="公開中の定期開催プログラム" subText="Regular Program" />
      <div className="space-y-4">
        {programs.map(({ gym, program }) => (
          <MyProgramCard
            key={program.id}
            imageUrl={program.imageUrl}
            imageAlt={program.title}
            title={program.title}
            gymName={gym.name}
            schedule={`毎週${program.schedules
              .map(({ weekday }) => WEEKDAY[weekday as keyof typeof WEEKDAY])
              .join(',')}曜日 ${program.schedules[0].startHour}:${program.schedules[0].startMinute}~`}
            actionContent={<RegularProgramEllipsisButton programId={program.id} />}
          />
        ))}
      </div>
    </section>
  )
}
