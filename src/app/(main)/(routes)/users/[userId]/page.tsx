import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getEntryPrograms } from '@/actions/programs'
import { getUserById } from '@/actions/users'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'
import { DetailRow } from '@/components/row'
import { Age, City, Gender, Job } from '@/enums'
import { formatJstDate } from '@/utils'

const UserPage = async ({ params }: { params: { userId: string } }) => {
  const user = await getUserById(params.userId)

  if (!user) {
    return notFound()
  }

  const entryPrograms = await getEntryPrograms()

  return (
    <AccountPageContainer user={user}>
      <section>
        <HeadingWithSubtitle heading="プロフィール" subTitle="Profie" />
        <div className="space-y-4">
          <DetailRow label="性別" value={user.gender ? Gender[user.gender] : '未設定'} />
          <DetailRow label="年齢" value={user.age ? Age[user.age] : '未設定'} />
          <DetailRow
            label="職業"
            value={user.jobs.length ? user.jobs.map(({ jobId }) => Job[jobId]).join(', ') : '未設定'}
          />
          <DetailRow
            label="活動エリア"
            value={user.activeAreas.length ? user.activeAreas.map((area) => City[area.cityId]).join(', ') : '未設定'}
          />
          <DetailRow label="プロフィール" value={user.profile || '未設定'} />
          <DetailRow label="所属組織" value={user.company || '未設定'} />
          <DetailRow label="役職" value={user.position || '未設定'} />
        </div>
      </section>

      <section>
        <HeadingWithSubtitle heading="エントリーしたプログラム" subTitle="Entry Programs" />
        {entryPrograms?.length ? (
          <div className="space-y-4">
            {entryPrograms.map((entryProgram, index) => (
              <Link
                href={`/contents/${entryProgram.id}`}
                key={index}
                className="flex h-14 w-full bg-white rounded-md shadow-lg"
              >
                <div className="relative w-24 sm:w-40 rounded-l-md">
                  <Image
                    src={entryProgram.imageUrl}
                    alt="コンテンツ画像"
                    fill
                    sizes="100%"
                    priority={true}
                    className="absolute inset-0 object-cover rounded-l-md"
                  />
                  <div className="absolute inset-0 bg-black/25 rounded-l-md" />
                  {/* <div className="absolute inset-0 h-fit w-fit m-auto text-white text-center font-bold leading-4">
                    {formatJstDate({ date: entryProgram.startDate })}
                  </div> */}
                </div>
                <div className="flex items-center flex-1 p-4">
                  <p className="text-sm text-slate-500">{entryProgram.title}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p>エントリーしたコンテンツはありません</p>
        )}
      </section>
    </AccountPageContainer>
  )
}

export default UserPage
