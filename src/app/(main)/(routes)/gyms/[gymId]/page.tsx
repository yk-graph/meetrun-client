import { notFound } from 'next/navigation'
import Image from 'next/image'

import { getGymById } from '@/actions/gyms'
import { getCurrentUser } from '@/actions/users'
import { CardContainer, MainPageContainer, NarrowContainer } from '@/components/container'
import { HeadingWithSubtitle } from '@/components/common'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ProgramCard } from '@/components/card'

interface GymPageProps {
  params: {
    gymId: string
  }
}

const GymPage = async ({ params }: GymPageProps) => {
  const { gymId } = params
  const gym = await getGymById(gymId)
  const currentUser = await getCurrentUser()

  if (!gym) {
    notFound()
  }

  return (
    <MainPageContainer
      coverImage={`/images/gym/${gym.imageUrl}`}
      title={`MeetRun ${gym.name}`}
      tagline={gym.description}
      headContents={<Button variant={'outline'}>ジムに所属する</Button>}
    >
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="ジムの運営スタッフ" subTitle="Staffs" align="center" />
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-16">
              {!!gym.staffs.length ? (
                gym.staffs.map((staff, index) => (
                  <div key={index} className="space-y-2 text-center">
                    <Avatar className="h-[120px] w-[120px] sm:h-40 sm:w-40">
                      <AvatarImage src={staff.user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
                    </Avatar>
                    <p className="text-slate-500 font-bold">{staff.user.name}さん</p>
                  </div>
                ))
              ) : (
                <div className="space-y-2 text-center">
                  <div className="relative h-[120px] w-[120px] sm:h-40 sm:w-40">
                    <Image
                      src="/images/common/kitamura_masashi.jpg"
                      alt="cover"
                      fill
                      sizes="100%"
                      className="object-cover rounded-full"
                    />
                  </div>
                  <p className="text-slate-500 font-bold">MeetRun公式</p>
                </div>
              )}
            </div>
            <p className="text-center text-yellow-700">
              MeetRun{gym.name}ではジムの運営を手伝ってくれる方を募集しています！
              <br />
              運動して健康になって副収入を得ませんか？
            </p>
          </div>
        </section>

        <section>
          <HeadingWithSubtitle
            heading={`現在${gym.members.length}名のメンバーが参加中です`}
            subTitle="Gym's Member"
            align="center"
          />
          <div className="w-full mt-4 text-center">
            <Button variant={'outline'}>ジムに所属する</Button>
          </div>
        </section>

        <section>
          <HeadingWithSubtitle heading="ジムで公開しているプログラム" subTitle="Gym's Programs" align="center" />
          {gym.gymPrograms.length ? (
            <CardContainer size={'large'}>
              {gym.gymPrograms.map(({ program }) => (
                <ProgramCard
                  key={program.id}
                  imageUrl={program.imageUrl}
                  href={`/gyms/${gym.id}/${program.id}`}
                  label={program.category.label}
                  title={program.title}
                  message={program.message}
                  supervisorUrl={program.supervisor?.user.avatarUrl}
                />
              ))}
            </CardContainer>
          ) : (
            <p>ジムで公開しているプログラムはありません</p>
          )}
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default GymPage
