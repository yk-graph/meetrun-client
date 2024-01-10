import Image from 'next/image'
import Link from 'next/link'

import { db } from '@/lib/db'
import { ProgramStatus } from '@/enums'

export default async function ProgramDetailPage({ params }: { params: { gymId: string; programId: string } }) {
  const program = await db.program.findUnique({
    where: { id: params.programId },
    include: {
      user: true,
      gym: true,
      programEntries: {
        include: {
          user: true,
        },
      },
    },
  })

  if (!program) {
    return <div>404</div>
  }

  const programDetail = {
    id: program.id,
    organizeUser: {
      id: program.user.id,
      nameSei: program.user.nameSei,
      nameMei: program.user.nameMei,
    },
    belongsGym: {
      id: program.gym.id,
      name: program.gym.name,
    },
    title: program.title,
    imageUrl: program.imageUrl,
    status: ProgramStatus[program.status],
    point: program.point,
    members: program.programEntries.map((programEntry) => ({
      id: programEntry.user.id,
      nameSei: programEntry.user.nameSei,
    })),
  }

  const displayMembers: React.ReactNode = programDetail.members.map((member) => (
    <div key={member.id}>
      <span className="mr-2">{member.id}</span>
      <Link href={`/users/${member.id}`}>
        <span>{member.nameSei}さん</span>
      </Link>
    </div>
  ))

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">{programDetail.title}</h1>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">プログラム情報</h2>
        <div>id: {programDetail.id}</div>
        <div>status: {programDetail.status}</div>
        <div>point: {programDetail.point}</div>
        <Image src={programDetail.imageUrl} width={200} height={200} alt={program.title} />
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">オーガナイザー情報</h2>
        <span className="mr-2">{programDetail.organizeUser.id}</span>
        <Link href={`/users/${programDetail.organizeUser.id}`}>
          {programDetail.organizeUser.nameSei} {programDetail.organizeUser.nameMei}
        </Link>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">所属ジム</h2>
        <span className="mr-2">{programDetail.belongsGym.id}</span>
        <Link href={`/gyms/${params.gymId}`}>
          <span>MeetRun{programDetail.belongsGym.name}</span>
        </Link>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">参加メンバー</h2>
        {programDetail.members.length === 0 ? '参加者がいません' : displayMembers}
      </div>
    </div>
  )
}
