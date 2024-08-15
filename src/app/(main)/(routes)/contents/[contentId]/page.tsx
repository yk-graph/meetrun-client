import { redirect } from 'next/navigation'

import { getContentById } from '@/actions/contents'
import { ContentEntryCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { DateSelectContainer, MainPageContainer, NarrowContainer } from '@/components/container'

interface ContentPageProps {
  params: {
    contentId: string
  }
}

const ContentPage = async ({ params }: ContentPageProps) => {
  const { contentId } = params
  const content = await getContentById(contentId)

  if (!content) {
    redirect('/')
  }

  return (
    <MainPageContainer
      coverImage={content.imageUrl}
      title={content.title}
      tagline={content.tagline}
      headContents={
        <div className="h-8 w-fit px-4 flex justify-center items-center rounded-full bg-white/80">
          <p className="text-yellow-700 font-bold sm:text-xs truncate">{content.campaign}</p>
        </div>
      }
    >
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="ストーリー" subTitle="Story" align="center" />
          <div className="whitespace-pre-line text-center leading-8">{content.story}</div>
        </section>

        <section>
          <HeadingWithSubtitle heading="開催日" subTitle="Date of Entry" align="center" />
          <DateSelectContainer>
            {content.dates.map(({ id, date, body }) => (
              <ContentEntryCard key={id} date={date} body={body} />
            ))}
          </DateSelectContainer>
        </section>

        <section>
          <HeadingWithSubtitle heading="コンテンツの詳細" subTitle="About Countent" align="center" />
          <div>abc</div>
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default ContentPage
