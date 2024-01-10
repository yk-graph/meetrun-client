import Link from 'next/link'
import type { Gym, User } from '@prisma/client'

import { db } from '@/lib/db'

type GymIndex = Gym & { user: User }

export default async function GymsPage() {
  const gyms = await db.gym.findMany({
    include: {
      user: true,
    },
  })

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Gyms Page</h1>
      <ul>
        {gyms.map((gym: GymIndex) => (
          <Link key={gym.id} href={`/gyms/${gym.id}`}>
            <li>
              <h2 className="font-bold">MeetRun{gym.name}</h2>
              <p>owner is... {gym.user.nameSei}さん</p>
            </li>
            <hr className="my-2" />
          </Link>
        ))}
      </ul>
    </div>
  )
}
