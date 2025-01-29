import { User } from '@prisma/client'

import { Avatar, Heading } from '@/components/common'
import { GridContainer } from '@/components/container'

interface Props {
  staffs: {
    user: User
  }[]
}

async function StaffSection({ staffs }: Props) {
  return (
    <section>
      <Heading tag="h2" text="運営スタッフ" subText="Gym Staffs" />
      <GridContainer minmax={320} gap={4}>
        {staffs.map(({ user }) => (
          <div key={user.id} className="flex flex-col items-center gap-y-2">
            <Avatar src={user.avatarUrl} alt={user.name} size="3xl" />
            <p className="text-sm font-bold">{user.name}</p>
            <p className="text-sm text-slate-500 whitespace-pre-wrap">{user.profile}</p>
          </div>
        ))}
      </GridContainer>
    </section>
  )
}

export default StaffSection
