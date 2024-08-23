import Link from 'next/link'

import { getNearAreaGyms } from '@/actions/gyms'
import { getPrograms } from '@/actions/programs'
import { getCurrentUser, getNewEntryUsers } from '@/actions/users'
import { GymCard, ProgramCard, UserCard } from '@/components/card'
import { HeadingWithSubtitle, SearchResultDisplay } from '@/components/common'
import { CardContainer, MainPageContainer, UserContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { City, Prefecture } from '@/enums'
import { ProgramSearchParams } from '@/types'

const TopPage = async ({ searchParams }: { searchParams: ProgramSearchParams }) => {
  const currentUser = await getCurrentUser()
  const programs = await getPrograms()
  const gyms = await getNearAreaGyms(currentUser)
  const users = await getNewEntryUsers()

  const { prefecture, city, tag, keyword } = searchParams

  // パラメータの値(文字列)を数値型の配列に変換※値がない場合はundefined
  const prefectureParamsNumbers = Array.isArray(prefecture)
    ? prefecture.map((item) => Number(item))
    : prefecture
    ? [Number(prefecture)]
    : undefined
  const cityParamsNumbers = Array.isArray(city) ? city.map((item) => Number(item)) : city ? [Number(city)] : undefined

  // パラメータの値(数値が格納された配列)を文字列に変換
  const prefectureParamsStrings = prefectureParamsNumbers?.map((item) => Prefecture[item]) || []
  const cityParamsStrings = cityParamsNumbers?.map((item) => City[item]) || []
  const tagParamsStrings = Array.isArray(tag) ? tag.map((item) => item) : tag ? [tag] : []

  // パラメータの値を文字列に変換して、検索条件として表示するために配列に格納
  const searchParamsStrings = [
    ...prefectureParamsStrings,
    ...cityParamsStrings,
    ...tagParamsStrings,
    keyword ? `キーワード : ${keyword}` : '',
  ].join(', ')

  return (
    <MainPageContainer
      coverImage="/images/common/top-main.jpg"
      title="運動しよう、若返ろう"
      tagline={`MeetRunでは若返りのプロと一緒に参加できる運動プログラムを1万以上提供中\nさあ今すぐ若返ろう`}
      headContents={<Button variant={'outline'}>気になるプログラムを探す</Button>}
    >
      <section>
        <HeadingWithSubtitle heading="運動プログラム" subTitle="Programs" />
        <SearchResultDisplay result={`${programs?.length || 0}件`} searchParamsStrings={searchParamsStrings} />
        {programs && (
          <CardContainer size={'large'}>
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </CardContainer>
        )}
      </section>

      <section>
        <HeadingWithSubtitle heading="アウトドアフィットネスジム" subTitle="Outdoor Gyms" />
        {gyms && (
          <CardContainer size={'medium'}>
            {gyms.map((gym) => (
              <GymCard
                key={gym.id}
                name={gym.name}
                imageUrl={gym.imageUrl}
                href={`/gyms/${gym.id}`}
                prefecture={Prefecture[gym.prefectureId]}
                city={City[gym.cityId]}
              />
            ))}
          </CardContainer>
        )}
        <div className="w-full mt-4 text-center">
          <Link href={'/gyms'}>
            <Button variant={'outline'}>ジムを検索する</Button>
          </Link>
        </div>
      </section>

      <section>
        <HeadingWithSubtitle heading="新着メンバー" subTitle="New Members" />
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
        <div className="w-full mt-4 text-center">
          <Link href={'/users'}>
            <Button variant={'outline'}>メンバーを検索する</Button>
          </Link>
        </div>
      </section>
    </MainPageContainer>
  )
}

export default TopPage
