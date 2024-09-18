import { redirect } from 'next/navigation'

import { getMatchRequests } from '@/actions/match'
import { getCurrentUser } from '@/actions/users'
import { UserMatchApproveCard, UserMatchRequestCard } from '@/components/card'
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
            {matchRequests
              .filter((item) => item.status !== 'APPROVED')
              .map((matchRequest, index) => (
                <div key={index} className="space-y-2">
                  <UserMatchRequestCard matchRequest={matchRequest} currentUser={currentUser} />
                </div>
              ))}
          </div>
        ) : (
          <p className="text-slate-500">送ったリクエスト・受け取ったリクエストはありません</p>
        )}
      </section>

      <section>
        <HeadingWithSubtitle heading="承認済みのリクエスト" subTitle="Approve Request" />
        {!!matchRequests?.length ? (
          <div className="space-y-4">
            {matchRequests
              .filter((item) => item.status === 'APPROVED')
              .map((matchRequest, index) => (
                <div key={index} className="space-y-2">
                  <UserMatchApproveCard matchRequest={matchRequest} />
                </div>
              ))}
          </div>
        ) : (
          <p className="text-slate-500">承認済みのリクエストはありません</p>
        )}
      </section>
    </AccountPageContainer>
  )
}

export default RequestPage
