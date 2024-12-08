import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { RegularProgramEllipsisButton } from '@/components/action'
import { MyProgramCard } from '@/components/card'
import { Heading } from '@/components/common'
import { EventResult } from '@/types/event'

interface Props {
  programs: EventResult[]
}

export const SpotPrivateGymProgramsSection = ({ programs }: Props) => {
  return (
    <section id="spot">
      <Heading tag="h2" text="非公開のスポットプログラム" subText="Spot Program" />
      <div className="space-y-4">
        {programs.map(({ gymProgram, startAt }) => (
          <MyProgramCard
            key={gymProgram.program.id}
            imageUrl={gymProgram.program.imageUrl}
            imageAlt={gymProgram.program.title}
            title={gymProgram.program.title}
            gymName={gymProgram.gym.name}
            schedule={format(startAt, 'MM/dd HH:mm (E)', { locale: ja })}
            actionContent={<RegularProgramEllipsisButton gymId={gymProgram.gym.id} programId={gymProgram.program.id} />}
          />
        ))}
      </div>
    </section>
  )
}
