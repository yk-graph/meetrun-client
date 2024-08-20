import { redirect } from 'next/navigation'

import { getProgramById } from '@/actions/programs'
import { HeadingWithSubtitle } from '@/components/common'
import { MainPageContainer } from '@/components/container'
import { Avatar, AvatarImage } from '@/components/ui/avatar'

interface ProgramPageProps {
  params: {
    programId: string
  }
}

const ProgramPage = async ({ params }: ProgramPageProps) => {
  const { programId } = params
  const program = await getProgramById(programId)

  if (!program) {
    redirect('/')
  }

  return (
    <MainPageContainer
      coverImage={program.imageUrl}
      title={program.title}
      tagline={program.tagline}
      headContents={
        <div className="h-8 w-fit px-4 flex justify-center items-center rounded-full bg-white/80">
          <p className="text-yellow-700 font-bold sm:text-xs truncate">{program.message}</p>
        </div>
      }
    >
      <section>
        <HeadingWithSubtitle heading="プログラムについて" subTitle="About Program" align="center" />
        <div className="whitespace-pre-line text-center leading-8">{program.description}</div>
        {/* <div dangerouslySetInnerHTML={{ __html: program.description }} className="text-center leading-8" /> */}
      </section>
      <section>
        <HeadingWithSubtitle heading="プログラム監修" subTitle="Supervisors" align="center" />
        <div className="flex flex-wrap items-center justify-center gap-8">
          {program.supervisors.map((supervisor, index) => (
            <div key={index} className="space-y-2 text-center">
              <Avatar className="h-[120px] w-[120px] sm:h-40 sm:w-40">
                <AvatarImage src={supervisor.user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
              </Avatar>
              <p className="text-slate-500 font-bold">{supervisor.user.name}さん</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>{programId}のプログラムを展開しているジムの一覧（Map）</h2>
        <div>abc</div>
      </section>
    </MainPageContainer>
  )
}

export default ProgramPage
