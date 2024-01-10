import Image from 'next/image'
import Link from 'next/link'

import { db } from '@/lib/db'

export default async function GymDetailPage({ params }: { params: { gymId: string } }) {
  const gym = await db.gym.findUnique({
    where: { id: params.gymId },
    include: {
      user: true,
      programs: {
        include: {
          user: true,
        },
      },
      gymMembers: {
        include: {
          user: true,
        },
      },
    },
  })

  if (!gym) {
    return <div>404</div>
  }

  const gymDetail = {
    id: gym.id,
    ownerUser: {
      id: gym.user.id,
      nameSei: gym.user.nameSei,
      nameMei: gym.user.nameMei,
    },
    name: gym.name,
    imageUrl: gym.imageUrl,
    isOfficial: gym.isOfficial,
    isActive: gym.isActive,
    members: gym.gymMembers.map((member) => ({
      id: member.user.id,
      nameSei: member.user.nameSei,
    })),
    programs: gym.programs.map((program) => ({
      id: program.id,
      title: program.title,
      startDate: program.startDate,
      endDate: program.endDate,
      organizeUser: {
        id: program.user.id,
        nameSei: program.user.nameSei,
        nameMei: program.user.nameMei,
      },
    })),
  }

  const displayMembers: React.ReactNode = gymDetail.members.map((member) => (
    <div key={member.id}>
      <span className="mr-2">{member.id}</span>
      <Link href={`/users/${member.id}`}>
        <span>{member.nameSei}さん</span>
      </Link>
    </div>
  ))

  const displayPrograms: React.ReactNode = gymDetail.programs.map((program) => (
    <div key={program.id}>
      <span className="mr-2">{program.id}</span>
      <Link href={`/gyms/${params.gymId}/programs/${program.id}`}>
        <span>{program.title}</span>
      </Link>
    </div>
  ))

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">MeetRun{gymDetail.name}</h1>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">ジム情報</h2>
        <div>id: {gymDetail.id}</div>
        <div>isOfficial: {gymDetail.isOfficial ? '公式' : '非公式'}</div>
        <div>isActive: {gymDetail.isActive ? 'アクティブ' : '非アクティブ'}</div>
        <Image src={gymDetail.imageUrl} width={200} height={200} alt={gymDetail.name} />
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">ジムオーナー情報</h2>
        <span className="mr-2">{gymDetail.ownerUser.id}</span>
        <Link href={`/users/${gymDetail.ownerUser.id}`}>
          {gymDetail.ownerUser.nameSei} {gymDetail.ownerUser.nameMei}
        </Link>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">所属メンバー</h2>
        {gymDetail.members.length === 0 ? '参加者がいません' : displayMembers}
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">開催プログラム</h2>
        {gymDetail.programs.length === 0 ? '開催プログラムがありません' : displayPrograms}
      </div>
    </div>
  )
}
