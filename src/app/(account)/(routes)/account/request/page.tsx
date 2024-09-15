import { redirect } from 'next/navigation'

import { getMatchRequests } from '@/actions/match'
import { getCurrentUser } from '@/actions/users'
import { UserMatchRequestCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'

const RequestPage = async () => {
  const currentUser = await getCurrentUser()
  const matchRequests = await getMatchRequests()

  if (!currentUser) {
    redirect('/')
  }

  return (
    <AccountPageContainer user={currentUser}>
      <section>
        <HeadingWithSubtitle heading="リクエスト管理" subTitle="Manage Request" />
        {!!matchRequests?.length ? (
          <div className="space-y-4">
            {matchRequests.map((matchRequest, index) => (
              <div key={index} className="space-y-2">
                <UserMatchRequestCard matchRequest={matchRequest} currentUser={currentUser} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500">リクエストはありません</p>
        )}
      </section>

      <section>
        <HeadingWithSubtitle heading="承認済みのRequest" subTitle="Approve Request" />
        <div>abc</div>
      </section>
    </AccountPageContainer>
  )
}

export default RequestPage
