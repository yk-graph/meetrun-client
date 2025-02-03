import Image from 'next/image'

import { DetailHoverCard } from '@/components/card'
import { Heading, SmallHeading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { type ProgramResponse } from '@/types'

async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function ContentInfoSection({ programId }: { programId: string }) {
  const program = await fetchProgram(programId)

  if (!program) {
    return null
  }

  return (
    <>
      {/* プログラム説明 */}
      <section>
        <Heading tag="h2" text="プログラムについて" subText="About Program" />
        <p className="whitespace-pre-wrap">{program.description}</p>
      </section>

      {/* プログラム提供者情報 */}
      <section className="-mt-4 sm:-mt-8">
        <GridContainer minmax={480} gap={8}>
          <div className="relative w-full aspect-video rounded-lg overflow-hidden">
            <Image
              src={program.creator.avatarUrl}
              alt="プログラム提供者"
              fill
              sizes="100%"
              priority={true}
              className="absolute object-cover"
            />
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <SmallHeading title="プログラム提供者" />
              <p className="font-hPro6">{program.creator.name}</p>
              <p className="text-sm text-stone-500">
                {program.creator.company} {program.creator.position}
              </p>
            </div>
            <div className="space-y-1">
              <SmallHeading title="メッセージ" />
              <p className="whitespace-pre-wrap">{program.message}</p>
            </div>
          </div>
        </GridContainer>
      </section>

      {/* プログラムの特徴 */}
      {program.notes.length > 0 && (
        <section className="-mt-4 sm:-mt-8">
          <GridContainer minmax={320} gap={4}>
            {program.notes.map((note) => (
              <DetailHoverCard key={note.id} imageUrl={note.imageUrl} title={note.title} body={note.body} />
            ))}
          </GridContainer>
        </section>
      )}
    </>
  )
}

export default ContentInfoSection
