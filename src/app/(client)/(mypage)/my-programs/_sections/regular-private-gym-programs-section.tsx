import { RegularProgramEllipsisButton } from '@/components/action'
import { MyProgramCard } from '@/components/card'
import { Heading } from '@/components/common'
import { WEEKDAY } from '@/constants'
import { GymProgramResult } from '@/types'

interface Props {
  programs: GymProgramResult[]
}

export const RegularPrivateGymProgramsSection = ({ programs }: Props) => {
  return (
    <section id="regular">
      <Heading tag="h2" text="非公開の定期開催プログラム" subText="Regular Program" />
      <div className="space-y-4">
        {programs.map(({ gym, program }) => (
          <MyProgramCard
            key={program.id}
            imageUrl={program.imageUrl}
            imageAlt={program.title}
            title={program.title}
            gymName={gym.name}
            schedule={`${program.schedules.map(({ weekday }) => WEEKDAY[weekday as keyof typeof WEEKDAY]).join(',')} ${
              program.schedules[0].startHour
            }:${program.schedules[0].startMinute}~`}
            actionContent={<RegularProgramEllipsisButton gymId={gym.id} programId={program.id} />}
          />
        ))}
      </div>
    </section>
  )
}
