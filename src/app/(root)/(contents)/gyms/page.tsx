import Link from 'next/link'
import type { Gym, User } from '@prisma/client'
import { PrismaClientInitializationError, PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

import { db } from '@/lib/db'

type GymIndex = Gym & { user: User }

export default async function GymsPage() {
  let gyms: GymIndex[]

  try {
    gyms = await db.gym.findMany({
      include: {
        user: true,
      },
    })
  } catch (error: unknown) {
    let errorMessages

    if (error instanceof PrismaClientInitializationError) {
      errorMessages = 'データベースへの接続に失敗しました'
    }

    if (error instanceof PrismaClientKnownRequestError) {
      errorMessages = `何かしらのエラーが発生しました \n エラーコード : ${error.code}`
    }

    throw new Error(errorMessages)
  }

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
