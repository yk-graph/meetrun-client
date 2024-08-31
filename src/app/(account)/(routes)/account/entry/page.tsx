import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions/users'
// import { getEntryContents } from '@/actions/contents'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'
import { formatJstDate } from '@/utils'

const EntryPage = async () => {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect('/')
  }

  // const entryContents = await getEntryContents(currentUser.id)

  return (
    <AccountPageContainer user={currentUser}>
      <section>
        {/* <HeadingWithSubtitle heading="エントリーしたコンテンツ" subTitle="Entry Contents" />
        {entryContents?.length ? (
          <div className="space-y-4">
            {entryContents.map((entryContent, index) => (
              <Link
                href={`/contents/${entryContent.content.id}`}
                key={index}
                className="flex h-14 w-full bg-white rounded-md shadow-lg"
              >
                <div className="relative w-24 sm:w-40 rounded-l-md">
                  <Image
                    src={entryContent.content.imageUrl}
                    alt="コンテンツ画像"
                    fill
                    sizes="100%"
                    priority={true}
                    className="absolute inset-0 object-cover rounded-l-md"
                  />
                  <div className="absolute inset-0 bg-black/25 rounded-l-md" />
                  <div className="absolute inset-0 h-fit w-fit m-auto text-white text-center font-bold leading-4">
                    {formatJstDate({ date: entryContent.contentDate.date })}
                  </div>
                </div>
                <div className="flex items-center flex-1 p-4">
                  <p className="text-sm text-slate-500">{entryContent.content.title}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p>エントリーしたコンテンツはありません</p>
        )} */}
      </section>
    </AccountPageContainer>
  )
}

export default EntryPage
