import { MainPageContainer } from '@/components/container'

interface EventDetailPageProps {
  params: {
    gymId: string
    eventId: string
  }
}

const EventDetailPage = ({ params }: EventDetailPageProps) => {
  const { gymId, eventId } = params

  return (
    <MainPageContainer
      coverImage={'/images/common/top-main.jpg'}
      title="EventDetailPage"
      tagline={`${gymId}の${eventId}`}
    >
      <section>
        <h2>{gymId}のイベント一覧</h2>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
      </section>
    </MainPageContainer>
  )
}

export default EventDetailPage
