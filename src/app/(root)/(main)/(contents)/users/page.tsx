import { getAllUsers } from '@/actions/users'
import { FirstViewSection } from './_sections'

interface SearchParams {
  gender: string | string[]
  age: string | string[]
  job: string | string[]
  prefecture: string | string[]
  city: string | string[]
  keyword: string
}

export default async function UsersPage({ searchParams }: { searchParams: SearchParams }) {
  const { gender, age, job, prefecture, city, keyword } = searchParams

  const hasParams = !!gender || !!age || !!job || !!prefecture || !!city || !!keyword

  const users = await getAllUsers({
    params: {
      gender: Array.isArray(gender) ? gender.map((p) => Number(p)) : gender ? [Number(gender)] : undefined,
      age: Array.isArray(age) ? age.map((p) => Number(p)) : age ? [Number(age)] : undefined,
      job: Array.isArray(job) ? job.map((p) => Number(p)) : job ? [Number(job)] : undefined,
      prefecture: Array.isArray(prefecture)
        ? prefecture.map((p) => Number(p))
        : prefecture
        ? [Number(prefecture)]
        : undefined,
      city: Array.isArray(city) ? city.map((p) => Number(p)) : city ? [Number(city)] : undefined,
      keyword,
    },
  })

  // return null

  if (!users) {
    return <div>ユーザーが見つかりませんでした</div>
  }

  return (
    <>
      <FirstViewSection />
      <div className="container mx-auto pt-96">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-4 rounded-md shadow-md">
              <p>{user.name}</p>
              <p>{user.profile}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
