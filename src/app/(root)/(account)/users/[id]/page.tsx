import { db } from '@/lib/db'
import { Age, Gender, UserRole } from '@/enums'
import { SIZE } from '@/constants'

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

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">User Detail Page</h1>
      <div>id: {userDetail.id}</div>
      <div>name: {userDetail.nameSei}</div>
      <div>role: {userDetail.role}</div>
      <div>gender: {userDetail.gender}</div>
      <div>age: {userDetail.age}</div>
      <div>jobs: {userDetail.userJobs.length === 0 ? '未設定' : displayUserJobs}</div>
      <div>areas: {exchangedActiveAreas.length === 0 ? '未設定' : displayActiveAreas}</div>
      <div>{SIZE.TOP_HEADER_HEIGHT}</div>
    </div>
  )
}
