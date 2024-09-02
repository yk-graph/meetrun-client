import { getUsers } from '@/actions/users'
import { UserSearchButton } from '@/components/action-button'
import { UserCircleCard } from '@/components/card'
import { HeadingWithSubtitle, Pagination, SearchResultDisplay } from '@/components/common'
import { MainPageContainer, UserContainer } from '@/components/container'
import { FETCH_USER_LIMIT } from '@/constants'
import { UserSearchParams } from '@/types'
import { formatQueryStringsToNumbers, formatQueryToTerms } from '@/utils'

const UsersPage = async ({ searchParams }: { searchParams: UserSearchParams }) => {
  const { gender, age, job, prefecture, city, keyword, page } = searchParams

  const hasParams = !!gender || !!age || !!job || !!prefecture || !!city || !!keyword

  // クエリパラメーターを取得して検索条件を文字列に変換する処理
  const searchTermStrings = formatQueryToTerms({
    prefectureQuery: prefecture,
    cityQuery: city,
    genderQuery: gender,
    ageQuery: age,
    jobQuery: job,
    keywordQuery: keyword,
  })

  const result = await getUsers({
    params: {
      prefecture: formatQueryStringsToNumbers({ type: 'prefecture', prefectureQuery: prefecture }),
      city: formatQueryStringsToNumbers({ type: 'city', cityQuery: city }),
      gender: formatQueryStringsToNumbers({ type: 'gender', genderQuery: gender }),
      age: formatQueryStringsToNumbers({ type: 'age', ageQuery: age }),
      job: formatQueryStringsToNumbers({ type: 'job', jobQuery: job }),
      keyword,
      page,
    },
  })

  if (!result) {
    return null
  }

  const { users, count } = result

  return (
    <MainPageContainer
      coverImage="/images/common/users-main.jpg"
      title="メンバーを見つける"
      headContents={<UserSearchButton searchParams={searchParams} />}
    >
      <section>
        <HeadingWithSubtitle heading="登録メンバー" subTitle="Our members" />
        <SearchResultDisplay result={`${count}人`} searchTermStrings={searchTermStrings} />

        {users && (
          <UserContainer>
            {users.map((user) => (
              <UserCircleCard key={user.id} user={user} />
            ))}
          </UserContainer>
        )}
      </section>
      <section>
        <Pagination
          pageType="user"
          currentPage={page ? Number(page) : 1}
          totalPage={Math.ceil(count / FETCH_USER_LIMIT)}
          hasPageParams={!!page}
          hasParams={hasParams}
          searchParams={searchParams}
        />
      </section>
    </MainPageContainer>
  )
}

export default UsersPage
