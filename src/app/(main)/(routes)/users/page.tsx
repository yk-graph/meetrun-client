import { getAllUsers } from '@/actions/users'
import { UserSearchButton } from '@/components/action-button'
import { UserCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { MainPageContainer, UserContainer } from '@/components/container'
import { UserSearchParams } from '@/types'

const UsersPage = async ({ searchParams }: { searchParams: UserSearchParams }) => {
  const { gender, age, job, prefecture, city, keyword, page } = searchParams

  const hasParams = !!gender || !!age || !!job || !!prefecture || !!city || !!keyword

  const result = await getAllUsers({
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

  if (!result || !result.users.length) {
    return (
      <MainPageContainer coverImage="/images/common/users-main.jpg" title="メンバーを見つける">
        <section>
          <HeadingWithSubtitle heading="登録メンバー" subTitle="Our members" />
          <div>メンバーが見つかりませんでした</div>
        </section>
      </MainPageContainer>
    )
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
          <div className="flex items-center gap-x-4">
            <p className="text-slate-500 font-bold">ヒットした人数</p>
            <p className="font-bold">{userCount}人</p>
          </div>
          <div className="flex items-center gap-x-4">
            <p className="text-slate-500 font-bold">絞り込んだ条件</p>
            <p className="font-bold">東京都, 男性, 30代, 40代, 会社員</p>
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
    </MainPageContainer>
  )
}

export default UsersPage
