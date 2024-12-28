import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getUserById } from '@/actions'
import { PageContainer } from '@/components/container'
import { UserProvider } from '@/components/form'
import { AuthTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'

async function fetchUser() {
  const currentUser = await getCurrentUser()
  if (!currentUser.success || !currentUser.data) {
    redirect('/')
  }

  const user = await getUserById(currentUser.data.id).then((res) => res.data)
  if (!user) {
    redirect('/')
  }

  return user
}

export default async function AccountEditMyPage() {
  const user = await fetchUser()

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <AuthTopContent
          title={'ユーザー情報の更新'}
          description={`${user.name}さんの情報を更新します`}
          bottomContents={
            <Button size={'sm'} type={'reset'}>
              <Link href={'/account/mypage'}>マイページへ</Link>
            </Button>
          }
        />
      }
    >
      <section>
        <UserProvider user={user} />
      </section>
    </PageContainer>
  )
}
