import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { getProgramById } from '@/actions/programs'
import { getCurrentUser } from '@/actions/users'
import { ProgramEntryButton } from '@/components/action-button'
import { HeadingWithSubtitle, InfoDisplay } from '@/components/common'
import { MainPageContainer, NarrowContainer } from '@/components/container'
import { DetailRow } from '@/components/row'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { City, Prefecture } from '@/enums'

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

  // 現在のユーザーがプログラムにエントリーしていてstatusがpendingの場合はtrue
  const isRequesting = program.entries.some((entry) => entry.userId === currentUser?.id && entry.status === 'PENDING')

  return (
    <MainPageContainer
      coverImage={program.imageUrl}
      title={program.title}
      tagline={program.tagline}
      headContents={<ProgramEntryButton program={program} currentUser={currentUser} isRequesting={isRequesting} />}
    >
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="プログラムについて" subTitle="About Program" align="center" />
          <div className="space-y-4">
            {program.infos.map((info) => (
              <div key={info.id} className="text-center">
                <h3 className="text-slate-500 font-bold">{info.heading}</h3>
                <div className="h-[1px] w-40 bg-slate-300 my-1 mx-auto" />
                <p className="text-center break-words whitespace-pre-wrap leading-8">{info.body}</p>
              </div>
            ))}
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
              <p className="break-words whitespace-pre-wrap leading-6">{program.creator.profile}</p>
            </div>
          </div>
        </section>

        <section>
          <HeadingWithSubtitle heading="プログラム参加にあたって" subTitle="Program's Notes" align="center" />
          {program.notes.map((note) => (
            <InfoDisplay key={note.id} heading={note.heading}>
              <p className="break-words whitespace-pre-wrap leading-6">{note.body}</p>
            </InfoDisplay>
          ))}
        </section>

        <section>
          <HeadingWithSubtitle heading="アクセス" subTitle="Access" align="center" />
          <div className="space-y-2">
            <DetailRow label="エリア" value={`${Prefecture[program.prefectureId]} ${City[program.cityId]}`} />
            <DetailRow label="最寄り" value={program.access ? program.access : '未設定'} />
            <DetailRow label="場所" value={program.location ? program.location : '未設定'} />
          </div>
          {program.lat && program.lng && <AccessInfoMap lat={program.lat} lng={program.lng} />}
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default ProgramPage
