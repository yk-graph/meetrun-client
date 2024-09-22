import { notFound } from 'next/navigation'

import { getGymById } from '@/actions/gyms'
import { Heading } from '@/app/(admin)/_components/common'
import { PageContainer } from '@/app/(admin)/_components/container'
import { UpdateGymForm } from '@/app/(admin)/_components/form'

const GymEditPage = async ({ params }: { params: { gymId: string } }) => {
  const gym = await getGymById(params.gymId)

  if (!gym) {
    notFound()
  }

  return (
    <PageContainer>
      <Heading title="ジムの編集" tag="h1" />
      <UpdateGymForm gym={gym} />
    </PageContainer>
  )
}

export default GymEditPage
