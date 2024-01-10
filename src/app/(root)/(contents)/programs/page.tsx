import Link from 'next/link'
import type { Gym, Program, User } from '@prisma/client'

import { db } from '@/lib/db'

type ProgramIndex = Program & { gym: Gym; user: User }

export default async function ProgramsPage() {
  const programs = await db.program.findMany({
    include: {
      user: true,
      gym: true,
    },
  })

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Programs Page</h1>
      <ul>
        {programs.map((program: ProgramIndex) => (
          <Link key={program.id} href={`/gyms/${program.gymId}/programs/${program.id}`}>
            <li>
              <p>presented by MeetRun{program.gym.name}</p>
              <h2 className="font-bold">{program.title}</h2>
              <p>organizer is... {program.user.nameSei}さん</p>
            </li>
            <hr className="my-2" />
          </Link>
        ))}
      </ul>
    </div>
  )
}
