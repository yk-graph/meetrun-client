import { getAllUsers } from '@/actions/users'
import { FirstViewSection, UserIndexSection } from './_sections'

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

  if (!users) {
    return <div>ユーザーが見つかりませんでした</div>
  }

  return (
    <>
      <FirstViewSection />
      <UserIndexSection users={users} hasParams={hasParams} />
    </>
  )
}
