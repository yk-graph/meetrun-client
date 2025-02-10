import { PageContainer } from '@/components/container'
import { PasswordForgetForm } from '@/components/form'
import { MainTopContent } from '@/components/template'

export default async function PasswordForgetPage() {
  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={'/image/common/register.jpg'}
          title={'パスワードを忘れた方'}
          containerPCHeight="sm"
        />
      }
    >
      <PasswordForgetForm />
    </PageContainer>
  )
}
