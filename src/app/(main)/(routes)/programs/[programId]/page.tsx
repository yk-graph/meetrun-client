import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { getProgramById } from '@/actions/programs'
import { getCurrentUser } from '@/actions/users'
import { HeadingWithSubtitle } from '@/components/common'
import { MainPageContainer, NarrowContainer } from '@/components/container'
import { Avatar, AvatarImage } from '@/components/ui/avatar'

interface ProgramPageProps {
  params: {
    programId: string
  }
}

const ProgramPage = async ({ params }: ProgramPageProps) => {
  const { programId } = params

  const currentUser = await getCurrentUser()
  const program = await getProgramById(programId)

  if (!program) {
    return notFound()
  }

  const AccessInfoMap = dynamic(() => import('@/components/map/access-info-map'), {
    ssr: false,
  })

  // 対象のプログラムがログインしているユーザーが作成したものかどうか判定
  const isCreator = currentUser && program.creatorId ? program.creatorId === currentUser.id : false

  return (
    <MainPageContainer coverImage={program.imageUrl} title={program.title} tagline={program.tagline}>
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="プログラムについて" subTitle="About Program" align="center" />
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-slate-500 font-bold">{program.aboutHeading}</h3>
              <div className="h-[1px] w-40 bg-slate-300 my-1 mx-auto" />
              <p className="text-center whitespace-pre-wrap leading-6">{program.aboutBody}</p>
            </div>
            {/* <div className="text-center">
              <h3 className="text-slate-500 font-bold">対応可能なエリア</h3>
              <div className="h-[1px] w-40 bg-slate-300 mx-auto mt-1 mb-2" />
              <div className="flex flex-wrap justify-center gap-1">
                {program.areas.map((area) => (
                  <Badge key={area.cityId} variant={'secondary'}>
                    {City[area.cityId]}
                  </Badge>
                ))}
              </div>
            </div> */}
          </div>
        </section>

        <section>
          <HeadingWithSubtitle heading="プログラムの監修者" subTitle="Program Supervisor" align="center" />
          <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-16">
            <div className="space-y-2 text-center">
              <Avatar className="h-[120px] w-[120px] sm:h-40 sm:w-40 mx-auto">
                <AvatarImage src={program.creator.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
              </Avatar>
              <h3 className="text-slate-500 font-bold">{program.creator.name}さん</h3>
              <p className="whitespace-pre-wrap leading-6">{program.creator.profile}</p>
            </div>
          </div>
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default ProgramPage
