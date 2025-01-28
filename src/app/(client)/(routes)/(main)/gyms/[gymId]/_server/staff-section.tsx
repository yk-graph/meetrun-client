import { User } from '@prisma/client'

import { Heading } from '@/components/common'

interface Props {
  staffs: {
    user: User
  }[]
}

async function StaffSection({ staffs }: Props) {
  return (
    <section>
      <Heading tag="h2" text="運営スタッフ" subText="Gym Staffs" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {staffs.map(({ user }) => (
          <div key={user.id} className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center">
              <div className="ml-4">
                <h3 className="font-bold">{user.name}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StaffSection
