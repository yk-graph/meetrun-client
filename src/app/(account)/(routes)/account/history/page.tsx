import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions/users'
import { HistoryPageContainer } from '@/components/container'

const HistoryPage = async () => {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect('/')
  }

  return (
    <HistoryPageContainer user={currentUser}>
      <section>
        <h2>Programs</h2>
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
      <section>
        <h2>Gyms</h2>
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
    </HistoryPageContainer>
  )
}

export default HistoryPage
