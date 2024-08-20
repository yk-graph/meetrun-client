import { notFound } from 'next/navigation'

import { getContentById } from '@/actions/contents'
import { getCurrentUser } from '@/actions/users'
import { ContentEntryCard } from '@/components/card'
import { HeadingWithSubtitle, NoteDisplay } from '@/components/common'
import { DateSelectContainer, MainPageContainer, NarrowContainer } from '@/components/container'

interface ContentPageProps {
  params: {
    contentId: string
  }
}

const ContentPage = async ({ params }: ContentPageProps) => {
  const { contentId } = params
  const content = await getContentById(contentId)
  const currentUser = await getCurrentUser()

  if (!content) {
    notFound()
  }

  // ログインしているかどうか判定
  const isLogin = !!currentUser

  // 対象のコンテンツがログインしているユーザーが作成したものかどうか判定
  const isCreator = currentUser && content.creator ? content.creator.user.id === currentUser.id : false

  // 対象のコンテンツ実施日にログインしているユーザーがエントリー済みかどうか判定
  const isEntry = (contentDateId: number) => {
    if (!currentUser) return false
    return content.entries.some((entry) => entry.userId === currentUser.id && entry.contentDateId === contentDateId)
  }

  // 対象のコンテンツへのエントリーが初回かどうか判定
  const isFirstEntry = currentUser
    ? content.entries.filter((entry) => entry.userId === currentUser.id).length === 0
    : false

  const isFreeTrialAtFirstTime = content.hasFreeTrial && isFirstEntry

  return (
    <MainPageContainer
      coverImage={content.imageUrl}
      title={content.title}
      tagline={content.tagline}
      headContents={
        <div className="h-8 w-fit px-4 flex justify-center items-center rounded-full bg-white/80">
          <p className="text-yellow-700 font-bold sm:text-xs truncate">{content.message}</p>
        </div>
      }
    >
      <NarrowContainer>
        {content.story && (
          <section>
            <HeadingWithSubtitle heading="ストーリー" subTitle="Story" align="center" />
            <div className="whitespace-pre-line text-center leading-8">{content.story}</div>
          </section>
        )}

        <section>
          <HeadingWithSubtitle heading="開催日" subTitle="Date of Entry" align="center" />
          <DateSelectContainer>
            {content.dates.map((contentDate, index) => (
              <ContentEntryCard
                key={index}
                content={content}
                contentDate={contentDate}
                isLogin={isLogin}
                isCreator={isCreator}
                isEntry={isEntry(contentDate.id)}
                isFreeTrialAtFirstTime={isFreeTrialAtFirstTime}
              />
            ))}
          </DateSelectContainer>
        </section>

        <section>
          <HeadingWithSubtitle heading="コンテンツの詳細" subTitle="About Countent" align="center" />
          <div className="space-y-4">
            {content.notes &&
              content.notes.map(({ heading, note }, index) => (
                <NoteDisplay key={index} heading={heading} note={note} />
              ))}
          </div>
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default ContentPage
