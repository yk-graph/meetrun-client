import Image from 'next/image'

import { GridContainer } from '@/components/container'
import { GymRecommend } from '@prisma/client'

async function fetchRecommends(gymId: string): Promise<GymRecommend[]> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}/recommends`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : []
}

export const RecommendSection = async ({ gymId }: { gymId: string }) => {
  const recommends = await fetchRecommends(gymId)

  if (!recommends.length) return null

  return (
    <section className="sm:-mt-8">
      <GridContainer minmax={320} gap={4}>
        {recommends.map((recommend) => (
          <div key={recommend.id} className="relative aspect-video rounded-lg overflow-hidden group">
            {recommend.imageUrl ? (
              <Image
                src={recommend.imageUrl}
                alt="おすすめ画像"
                fill
                sizes="100%"
                priority={true}
                className="absolute inset-0 object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gray-300" />
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition group-hover:duration-300" />
            <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center gap-y-2 px-4">
              {recommend.title && (
                <p className="text-white text-center text-lg font-bold opacity-0 group-hover:opacity-100 group-hover:duration-300">
                  {recommend.title}
                </p>
              )}
              {recommend.body && (
                <p className="text-white text-center whitespace-pre-wrap opacity-0 group-hover:opacity-100 group-hover:duration-300">
                  {recommend.body}
                </p>
              )}
            </div>
          </div>
        ))}
      </GridContainer>
    </section>
  )
}
