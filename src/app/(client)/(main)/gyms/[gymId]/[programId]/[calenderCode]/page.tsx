import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getChatsByEventId, getCurrentUser, getEvent } from '@/actions'
import { EntryEventButton, OpenEventChatButton, UserRegisterButton } from '@/components/action'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'
import { convertCityCodeToName, convertPrefectureCodeToName, convertUTCtoJST } from '@/utils'

interface Props {
  params: { gymId: string; programId: string; calenderCode: string }
}

async function fetchEvent(gymId: string, programId: string, calenderCode: string) {
  const result = await getEvent(gymId, programId, calenderCode)
  if (!result.success) return undefined
  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId, programId, calenderCode } = params
  const event = await fetchEvent(gymId, programId, calenderCode)

  if (!event) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: `MeetRun${event.gymProgram.gym.name} | ${event.gymProgram.program.title}`,
    description: `${event.gymProgram.gym.location}のアウトドアフィットネスジムです。${event.gymProgram.program.title} | 運動したい方、ダイエットしたい方、身体を動かしたい方、お待ちしています！`,
    openGraph: {
      images: [`${event.gymProgram.program.imageUrl}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export default async function GymEventPage({ params }: Props) {
  const { gymId, programId, calenderCode } = params
  const event = await fetchEvent(gymId, programId, calenderCode)
  const currentUser = await getCurrentUser().then((res) => (res.success && res.data) || null)

  if (!event) {
    notFound()
  }

  const chats = await getChatsByEventId(event.id).then((res) => (res.success && res.data) || null)

  const isEntry = currentUser
    ? event.entries.some((entry) => entry.userId === currentUser.id && entry.entryStatus === 'ENTRY')
    : false
  const isCreator = currentUser ? event.gymProgram.program.creator.id === currentUser.id : false
  const entryUsers = !!event.entries.length
    ? event.entries.filter((entry) => entry.entryStatus === 'ENTRY').map((entry) => entry.user)
    : []

  const entryButton = () => {
    if (!currentUser) {
      return <UserRegisterButton text="エントリー" isLogin={false} />
    } else if (isCreator) {
      return (
        <Button size={'sm'} variant={'transparent'}>
          編集
        </Button>
      )
    } else if (isEntry) {
      return (
        <Button size={'sm'} variant={'outline'} disabled>
          エントリー済み
        </Button>
      )
    } else {
      return <EntryEventButton userId={currentUser.id} event={event} />
    }
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={event.gymProgram.program.imageUrl}
          title={event.gymProgram.program.title}
          headContents={
            <div className="flex flex-col items-center gap-y-1 text-white font-bold">
              <p className="text-sm">開催日・費用</p>
              <div className="h-[1px] bg-white w-full" />
              <div className="text-center">
                <p>{convertUTCtoJST(event.startAt!)}</p>
                <p>{event.eventFee}</p>
              </div>
            </div>
          }
          bottomContents={entryButton()}
        />
      }
    >
      {/* チャットボタン */}
      {currentUser && <OpenEventChatButton userId={currentUser.id} evnetId={event.id} />}

      <section>
        <Heading tag="h2" text="メッセージ" subText="Message" />
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <Link href={`/users/${event.gymProgram.program.creator.id}`}>
            <div className="w-[120px] flex flex-col items-center gap-y-1">
              <Avatar
                src={event.gymProgram.program.creator.avatarUrl || '/image/common/default-user.png'}
                alt={event.gymProgram.program.creator.name || '開催者の画像'}
                size="2xl"
              />
              <p className="text-sm text-slate-500 font-bold">{event.gymProgram.program.creator.name}</p>
            </div>
          </Link>
          <div className="flex-1">
            <p className="whitespace-pre-wrap">{event.gymProgram.program.message}</p>
          </div>
        </div>
      </section>

      {entryUsers.length !== 0 && (
        <section>
          <Heading
            tag="h2"
            text="参加メンバー"
            subText="Entry Members"
            description={`現在${entryUsers.length}名のメンバーが参加しています`}
          />
          <GridContainer minmax={80} gap={4}>
            {entryUsers.map((user) => (
              <Link
                key={user.id}
                href={`/users/${user.id}`}
                className="flex items-center justify-center flex-col gap-y-1"
              >
                <Avatar
                  src={user.avatarUrl || '/image/common/default-user.png'}
                  alt={user.name || '名前'}
                  size={'xl'}
                />
                <p className="text-sm text-slate-500 font-bold">{user.name || '名前'}</p>
              </Link>
            ))}
          </GridContainer>
        </section>
      )}

      <section>
        <Heading tag="h2" text="プログラム詳細" subText="Program Detail" />
        <div className="space-y-4">
          {/* プログラム概要 */}
          <HeadingRowWithUnderline title="プログラム概要" content={event.gymProgram.program.description} />
          {/* プログラム費用 */}
          <HeadingRowWithUnderline
            title="プログラム費用"
            content={`${event.eventFee}\nプログラム開催日当日に直接お渡しください。`}
          />
          {/* プログラム詳細 */}
          {event.gymProgram.program.notes &&
            event.gymProgram.program.notes.map((note) => (
              <HeadingRowWithUnderline key={note.id} title={note.title} content={note.content} />
            ))}
          {/* ジム情報 */}
          <HeadingRowWithUnderline
            title="ジム情報"
            content={`MeetRun${event.gymProgram.gym.name} | ${convertPrefectureCodeToName(
              event.gymProgram.gym.prefectureCode,
            )} ${convertCityCodeToName(event.gymProgram.gym.cityCode)}`}
            href={`/gyms/${event.gymId}`}
          />
          {/* MAP */}
          <InfoMap lat={Number(event.gymProgram.gym.lat)} lng={Number(event.gymProgram.gym.lng)} />
        </div>
      </section>

      <section>
        <Heading
          tag="h2"
          text="チャットボード"
          subText="Chat Board"
          description={
            <p className="text-sm text-slate-500">
              プログラムの内容や集合場所など、開催者への質問があればこちらにメッセージをしてください！
            </p>
          }
        />
        {chats && (
          <div className="space-y-4">
            {chats.map((chat) => (
              <div key={chat.id} className="flex gap-4 items-start">
                <Avatar
                  src={chat.user.avatarUrl || '/image/common/default-user.png'}
                  alt={chat.user.name || '未登録'}
                  size="md"
                />
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold">{convertUTCtoJST(chat.createdAt)}</p>
                    <p className="text-xs text-slate-500 font-bold">{chat.user.name}</p>
                  </div>
                  <p className="whitespace-pre-wrap">{chat.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageContainer>
  )
}
