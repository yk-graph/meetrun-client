import { getAllUsers } from '@/actions/users'
import { Pagination } from '@/components/common'
import { FETCH_USER_LIMIT } from '@/constants'
import { FirstViewSection, UserIndexSection } from './_sections'

interface SearchParams {
  gender: string | string[]
  age: string | string[]
  job: string | string[]
  prefecture: string | string[]
  city: string | string[]
  keyword: string
  page?: number
}

export default async function UsersPage({ searchParams }: { searchParams: SearchParams }) {
  const { gender, age, job, prefecture, city, keyword, page } = searchParams

  const hasParams = !!gender || !!age || !!job || !!prefecture || !!city || !!keyword

  const { userCount, users } = await getAllUsers({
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
      page,
    },
  })

  return (
    <>
      <FirstViewSection />
      <UserIndexSection userCount={userCount} users={users} hasParams={hasParams} />
      <Pagination
        currentPage={page ? Number(page) : 1}
        totalPage={Math.ceil(userCount / FETCH_USER_LIMIT)}
        hasPageParams={!!page}
        hasOtherParams={hasParams}
      />
    </>
  )
}
