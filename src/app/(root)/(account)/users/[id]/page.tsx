import Link from 'next/link'

import { db } from '@/lib/db'
import { Age, Gender, UserRole } from '@/enums'

export default async function UserDetailPage({ params }: { params: { id: string } }) {
  const user = await db.user.findUnique({
    where: { id: params.id },
    include: {
      userJobs: {
        include: {
          job: true,
        },
      },
      activeAreas: {
        include: {
          prefecture: true,
          city: true,
        },
      },
      gyms: true,
      gymMembers: {
        include: {
          gym: true,
        },
      },
      programs: {
        include: {
          gym: true,
        },
      },
    },
  })

  if (!user) {
    return <div>404</div>
  }

  const userDetail = {
    id: user.id,
    nameSei: user.nameSei,
    nameMei: user.nameMei,
    email: user.email,
    role: UserRole[user.role],
    avatarUrl: user.avatarUrl,
    gender: user.gender ? Gender[user.gender] : '未設定',
    age: user.age ? Age[user.age] : '未設定',
    userJobs: user.userJobs.map((job) => job.job.label),
    activeAreas: user.activeAreas.map((activeArea) => ({
      prefecture: activeArea.prefecture.name,
      city: activeArea.city.name,
    })),
    ownerGyms: user.gyms.map((gym) => ({
      id: gym.id,
      name: gym.name,
    })),
    belongsGyms: user.gymMembers.map((gymMember) => ({
      id: gymMember.gym.id,
      name: gymMember.gym.name,
    })),
    organizedPrograms: user.programs.map((program) => ({
      id: program.id,
      name: program.title,
      gym: {
        id: program.gym.id,
        name: program.gym.name,
      },
    })),
  }

  const displayUserJobs: React.ReactNode = userDetail.userJobs.map((job) => (
    <span key={job} className="mr-2">
      {job}
    </span>
  ))

  // 取得したデータの表示形式の変換 -> income: [{prefecture: '東京都', city: '渋谷区'},{prefecture: '東京都', city: '渋谷区'}] -> output: [{prefecture: '東京都', cities: ['渋谷区', '渋谷区']}]
  const exchangedActiveAreas: { prefecture: string; cities: string[] }[] = []
  for (const item of userDetail.activeAreas) {
    const existingPref = exchangedActiveAreas.find((item) => item.prefecture === item.prefecture)
    if (existingPref) {
      existingPref.cities.push(item.city)
    } else {
      exchangedActiveAreas.push({ prefecture: item.prefecture, cities: [item.city] })
    }
  }

  const displayActiveAreas: React.ReactNode = exchangedActiveAreas.map((area, i) => (
    <span key={i}>
      <span className="mr-2">{area.prefecture}</span>
      <span>
        {area.cities.map((city) => (
          <span key={city} className="mr-1">
            {city}
          </span>
        ))}
      </span>
    </span>
  ))

  const displayOwnerGyms: React.ReactNode = userDetail.ownerGyms.map((gym) => (
    <div key={gym.id}>
      <span className="mr-2">{gym.id}</span>
      <Link href={`/gyms/${gym.id}`}>
        <span>MeetRun{gym.name}</span>
      </Link>
    </div>
  ))

  const displayBelongsGyms: React.ReactNode = userDetail.belongsGyms.map((gym) => (
    <div key={gym.id}>
      <span className="mr-2">{gym.id}</span>
      <Link href={`/gyms/${gym.id}`}>
        <span>MeetRun{gym.name}</span>
      </Link>
    </div>
  ))

  const displayOrganizedPrograms: React.ReactNode = userDetail.organizedPrograms.map((program) => (
    <div key={program.id}>
      <span className="mr-2">{program.id}</span>
      <Link href={`/gyms/${program.gym.id}/programs/${program.id}`}>
        <span>{program.name}</span>
      </Link>
    </div>
  ))

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">
        {userDetail.nameSei} {userDetail.nameMei}
      </h1>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">ユーザー情報</h2>
        <div>id: {userDetail.id}</div>
        <div>role: {userDetail.role}</div>
        <div>gender: {userDetail.gender}</div>
        <div>age: {userDetail.age}</div>
        <div>jobs: {userDetail.userJobs.length === 0 ? '未設定' : displayUserJobs}</div>
        <div>areas: {exchangedActiveAreas.length === 0 ? '未設定' : displayActiveAreas}</div>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">管理しているジム</h2>
        {userDetail.ownerGyms.length === 0 ? '管理しているジムはありません' : displayOwnerGyms}
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">所属ジム</h2>
        <div>{userDetail.belongsGyms.length === 0 ? 'どこにも所属していません' : displayBelongsGyms}</div>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">管理しているプログラム</h2>
        {userDetail.organizedPrograms.length === 0 ? '管理しているプログラムはありません' : displayOrganizedPrograms}
      </div>
    </div>
  )
}
