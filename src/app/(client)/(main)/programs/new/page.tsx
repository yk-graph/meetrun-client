import { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { CreateProgramForm, CreateProgramProvider } from '@/components/form'
import { MainTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム新規作成',
  description: 'MeetRunのプログラム新規作成ページです。アカウントがあれば誰でもプログラムを作成することができます。',
}

export default async function ProgramCreatePage() {
  const currentUser = await getCurrentUser()

  if (!currentUser.success || !currentUser.user) {
    redirect('/')
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage="/image/common/fitness-2.jpg"
          title="プログラムを作成する"
          headContents={
            <Button size={'sm'} variant={'transparent'}>
              <Link href="/programs/about">プログラム作成について</Link>
            </Button>
          }
        />
      }
    >
      {/* ジムが選択されている場合はプログラムの必要項目を入力するコンポーネントを表示 */}
      <CreateProgramProvider creatorId={currentUser.user.id}>
        <section>
          <Heading tag="h2" text="プログラム作成" subText="Create Regular Program" />
          <CreateProgramForm />
        </section>
      </CreateProgramProvider>
    </PageContainer>
  )
}
