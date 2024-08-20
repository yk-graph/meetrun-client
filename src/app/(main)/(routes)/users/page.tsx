import { getUsers } from '@/actions/users'
import { UserSearchButton } from '@/components/action-button'
import { UserCard } from '@/components/card'
import { HeadingWithSubtitle, Pagination } from '@/components/common'
import { MainPageContainer, UserContainer } from '@/components/container'
import { FETCH_USER_LIMIT } from '@/constants'
import { Age, City, Gender, Job, Prefecture } from '@/enums'
import { UserSearchParams } from '@/types'

const UsersPage = async ({ searchParams }: { searchParams: UserSearchParams }) => {
  const { gender, age, job, prefecture, city, keyword, page } = searchParams

  const hasParams = !!gender || !!age || !!job || !!prefecture || !!city || !!keyword

  const genderParamsNumbers = Array.isArray(gender)
    ? gender.map((item) => Number(item))
    : gender
    ? [Number(gender)]
    : undefined
  const ageParamsNumbers = Array.isArray(age) ? age.map((item) => Number(item)) : age ? [Number(age)] : undefined
  const jobParamsNumbers = Array.isArray(job) ? job.map((item) => Number(item)) : job ? [Number(job)] : undefined
  const prefectureParamsNumbers = Array.isArray(prefecture)
    ? prefecture.map((item) => Number(item))
    : prefecture
    ? [Number(prefecture)]
    : undefined
  const cityParamsNumbers = Array.isArray(city) ? city.map((item) => Number(item)) : city ? [Number(city)] : undefined

  // パラメータの値を文字列に変換
  const genderParamsStrings = genderParamsNumbers?.map((item) => Gender[item]) || []
  const ageParamsStrings = ageParamsNumbers?.map((item) => Age[item]) || []
  const jobParamsStrings = jobParamsNumbers?.map((item) => Job[item]) || []
  const prefectureParamsStrings = prefectureParamsNumbers?.map((item) => Prefecture[item]) || []
  const cityParamsStrings = cityParamsNumbers?.map((item) => City[item]) || []
  const searchParamsStrings = [
    ...genderParamsStrings,
    ...ageParamsStrings,
    ...jobParamsStrings,
    ...prefectureParamsStrings,
    ...cityParamsStrings,
    keyword ? `キーワード : ${keyword}` : '',
  ].join(', ')

  const result = await getUsers({
    params: {
      gender: genderParamsNumbers,
      age: ageParamsNumbers,
      job: jobParamsNumbers,
      prefecture: prefectureParamsNumbers,
      city: cityParamsNumbers,
      keyword,
      page,
    },
  })

  if (!result) {
    return null
  }

  const { userCount, users } = result

  return (
    <MainPageContainer
      coverImage="/images/common/users-main.jpg"
      title="メンバーを見つける"
      headContents={<UserSearchButton searchParams={searchParams} />}
    >
      <section>
        <HeadingWithSubtitle heading="登録メンバー" subTitle="Our members" />
        <div className="space-y-2 mb-8">
          <div className="flex items-start gap-x-4">
            <p className="w-28 text-slate-500 font-bold">ヒットした人数</p>
            <p className="flex-1 font-bold">{userCount}人</p>
          </div>
          <div className="flex items-start gap-x-4">
            <p className="w-28 text-slate-500 font-bold">絞り込んだ条件</p>
            <p className="flex-1 font-bold break-keep">{searchParamsStrings}</p>
          </div>
        </div>

        {users && (
          <UserContainer>
            {users.map((user) => (
              <UserCard
                key={user.id}
                name={user.name}
                age={user.age}
                jobs={user.jobs.map(({ jobId }) => jobId)}
                activeAreas={user.activeAreas.map(({ prefectureId }) => prefectureId)}
                avatarUrl={user.avatarUrl}
                href={`/users/${user.id}`}
              />
            ))}
          </UserContainer>
        )}
      </section>
      <section>
        <Pagination
          pageType="user"
          currentPage={page ? Number(page) : 1}
          totalPage={Math.ceil(userCount / FETCH_USER_LIMIT)}
          hasPageParams={!!page}
          hasParams={hasParams}
          searchParams={searchParams}
        />
      </section>
    </MainPageContainer>
  )
}

export default UsersPage
