import type { Metadata } from 'next'

import { getEvents } from '@/actions'
import { EventModalButtom } from '@/components/action'
import { EventResultCard } from '@/components/card'
import { Heading, Pagination } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { FETCH_EVENT_LIMIT, PROGRAM_CATEGORY } from '@/constants'
import { EventSearchParams } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

async function fetchEventsAndCount({ searchParams }: EventSearchParams) {
  const result = await getEvents({ searchParams })
  if (!result.success)
    return {
      count: 0,
      events: undefined,
    }
  return result.data
}

const replaceDate = (date: string) => `${date.slice(4, 6)}月${date.slice(6, 8)}日`

export async function generateMetadata({ searchParams }: EventSearchParams): Promise<Metadata> {
  const { date } = searchParams

  return {
    title: date ? `MeetRun | ${replaceDate(date)}に実施するプログラム一覧` : 'MeetRun | プログラム一覧',
    description:
      'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  }
}

export default async function EventsPage({ searchParams }: EventSearchParams) {
  const { count, events } = await fetchEventsAndCount({ searchParams })
  const { date, prefectureCode, cityCode, category, keyword, page } = searchParams

  const hasQuery = !!date || !!prefectureCode || !!cityCode || !!category || !!keyword || !!page

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={'/image/common/fitness-1.jpg'}
          title={'開催プログラム一覧'}
          headContents={
            <div className="flex flex-col gap-y-4 items-center">
              <div className="flex flex-col items-center text-white font-bold">
                <div className="flex justify-center gap-x-2">
                  {date && <p>{replaceDate(date)}</p>}
                  {prefectureCode && cityCode ? (
                    <p>{convertCityCodeToName(cityCode)}</p>
                  ) : prefectureCode ? (
                    convertPrefectureCodeToName(prefectureCode)
                  ) : cityCode ? (
                    convertCityCodeToName(cityCode)
                  ) : null}
                  {category && <p>{PROGRAM_CATEGORY[category]}</p>}
                </div>
                <div className="flex justify-center gap-x-2">{keyword && <p>キーワード &quot;{keyword}&quot;</p>}</div>
                <p>{count}件のプログラムがヒットしました</p>
                {!hasQuery && <p>検索条件を絞ってください</p>}
              </div>

              <EventModalButtom searchParams={searchParams} />
            </div>
          }
        />
      }
    >
      <section>
        <Heading
          tag="h2"
          text="プログラム一覧"
          subText="MeetRun Programs"
          description={
            (date || !!prefectureCode || cityCode || category) && (
              <p className="text-sm text-slate-500">{count}件のプログラムがヒットしました</p>
            )
          }
        />
        <GridContainer minmax={160} gap={4}>
          {events && events.map((event) => <EventResultCard key={event.id} event={event} />)}
        </GridContainer>
      </section>
      <section>
        <Pagination currentPage={page ? Number(page) : 1} totalPage={Math.ceil(count / FETCH_EVENT_LIMIT)} />
      </section>
    </PageContainer>
  )
}
