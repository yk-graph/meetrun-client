import { redirect } from 'next/navigation'
import { Suspense } from 'react'

import { getCurrentUser } from '@/actions'
import { LoadingDot } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'

import UpdateAccountSection from './_server/update-account-section'

export default async function AccountEditPage() {
  const currentUser = await getCurrentUser().then((res) => (res.success ? res.data : null))

  if (!currentUser) {
    redirect('/')
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent coverImage={'/image/common/register.jpg'} title={'アカウント情報編集'} containerPCHeight="sm" />
      }
    >
      <Suspense fallback={<LoadingDot />}>
        <UpdateAccountSection userId={currentUser.id} />
      </Suspense>
    </PageContainer>
  )
}
