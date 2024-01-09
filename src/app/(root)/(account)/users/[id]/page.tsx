import { db } from '@/lib/db'
import { Age, Gender, UserRole } from '@/enums'

export default async function UserDetailPage({ params }: { params: { id: string } }) {
  const user = await db.user.findUnique({
    where: { id: params.id },
    include: {
      jobs: {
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
    jobs: user.jobs.map((job) => job.job.label),
    activeAreas: user.activeAreas.map((activeArea) => ({
      prefecture: activeArea.prefecture.name,
      city: activeArea.city.name,
    })),
  }

  const displayActiveAreas: { prefecture: string; cities: string[] }[] = []
  for (const item of userDetail.activeAreas) {
    const existingPref = displayActiveAreas.find((item) => item.prefecture === item.prefecture)

    if (existingPref) {
      existingPref.cities.push(item.city)
    } else {
      displayActiveAreas.push({ prefecture: item.prefecture, cities: [item.city] })
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">User Detail Page</h1>
      <p>id: {userDetail.id}</p>
      <p>
        name: {userDetail.nameSei} {userDetail.nameMei}
      </p>
      <p>role: {userDetail.role}</p>
      <p>gender: {userDetail.gender}</p>
      <p>age: {userDetail.age}</p>
      <p>
        jobs:{' '}
        {userDetail.jobs.length === 0
          ? '未設定'
          : userDetail.jobs.map((job) => (
              <span key={job} className="mr-2">
                {job}
              </span>
            ))}
      </p>
      <div>
        areas:{' '}
        {displayActiveAreas.length === 0
          ? '未設定'
          : displayActiveAreas.map((area, i) => (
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
            ))}
      </div>
    </div>
  )
}
