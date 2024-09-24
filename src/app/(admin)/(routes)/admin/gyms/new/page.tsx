import { Heading } from '@/components/admin/common'
import { PageContainer } from '@/components/admin/container'
import { CreateGymForm } from '@/components/admin/form'

const AdminGymCreatePage = () => {
  return (
    <PageContainer>
      <Heading title="ジムの登録" tag="h1" />
      <CreateGymForm />
    </PageContainer>
  )
}

export default AdminGymCreatePage
