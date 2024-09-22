import { Heading } from '@/app/(admin)/_components/common'
import { PageContainer } from '@/app/(admin)/_components/container'
import { CreateGymForm } from '@/app/(admin)/_components/form'

const AdminGymCreatePage = () => {
  return (
    <PageContainer>
      <Heading title="ジムの登録" tag="h1" />
      <CreateGymForm />
    </PageContainer>
  )
}

export default AdminGymCreatePage
