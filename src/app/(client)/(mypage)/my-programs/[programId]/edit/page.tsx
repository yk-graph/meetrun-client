import { notFound } from 'next/navigation'

import { getProgram } from '@/actions'
import { PageContainer } from '@/components/container'
import { CreateRegularProgramForm, UpdateRegularProgramProvider } from '@/components/form'
import { MainPageContent } from '@/components/template'

export default async function MyProgramEditPage({ params }: { params: { programId: string } }) {
  const { programId } = params

  const program = await getProgram(programId)

  if (!program || !program.data) {
    notFound()
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={<MainPageContent coverImage="/image/common/fitness-2.jpg" title="プログラムを更新する" />}
    >
      {program.data.program.type === 'REGULAR' && (
        <UpdateRegularProgramProvider programData={program.data}>
          <CreateRegularProgramForm />
        </UpdateRegularProgramProvider>
      )}
    </PageContainer>
  )
}
