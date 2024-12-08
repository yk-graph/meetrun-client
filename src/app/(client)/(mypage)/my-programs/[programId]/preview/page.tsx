import { notFound } from 'next/navigation'

import { getGymProgram } from '@/actions'
import { EntryProgramButton, RequestProgramButton } from '@/components/action'
import { PageContainer } from '@/components/container'
import { GymProgramSectionContent, ProgramPageTopContent } from '@/components/template'

async function fetchGymProgram(gymId: string, programId: string) {
  const result = await getGymProgram(gymId, programId)
  if (!result.success) return undefined
  if (result.data.program.isPublished === true) return undefined
  return result.data
}

interface Props {
  searchParams: {
    gymId: string
    programId: string
    type: 'regular' | 'request'
  }
}

export default async function MyPreviewEditPage({ searchParams }: Props) {
  const { gymId, programId, type } = searchParams

  const gymProgram = await fetchGymProgram(gymId, programId)

  if (!gymProgram) {
    notFound()
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <ProgramPageTopContent
          coverImage={gymProgram.program.imageUrl}
          title={gymProgram.program.title}
          headline={type === 'regular' ? '※ここに開催日程が入ります' : type === 'request' ? 'リクエスト受付中！' : ''}
          description={gymProgram.program.description}
          bottomContents={
            type === 'regular' ? <EntryProgramButton /> : type === 'request' ? <RequestProgramButton /> : null
          }
        />
      }
    >
      <GymProgramSectionContent
        type={type}
        creator={gymProgram.program.creator}
        gym={gymProgram.gym}
        program={gymProgram.program}
        notes={gymProgram.program.notes}
      />
    </PageContainer>
  )
}
