import { MainPageContainer } from '@/components/container'

interface EventsPageProps {
  params: {
    gymId: string
  }
}

const EventsPage = ({ params }: EventsPageProps) => {
  const { gymId } = params

  return (
    <MainPageContainer coverImage={'/images/common/top-main.jpg'} title="EventsPage">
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

export default EventsPage
