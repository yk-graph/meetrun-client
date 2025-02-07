import { Avatar, Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { UserType } from '@/types'

interface Props {
  staffs: {
    user: UserType
  }[]
}

async function StaffSection({ staffs }: Props) {
  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container py-4">
      <Heading tag="h2" text="運営スタッフ" subText="Gym Staffs" />
      <GridContainer minmax={320} gap={4}>
        {staffs.map(({ user }) => (
          <div key={user.id} className="flex flex-col items-center gap-y-2">
            <Avatar src={user.avatarUrl} alt={user.name} size="3xl" />
            <h3>{user.name}</h3>
            <p className="text-sm whitespace-pre-wrap">{user.profile}</p>
          </div>
        ))}
      </GridContainer>
    </section>
  )
}

export default StaffSection
