import { GymRecommend } from '@prisma/client'

import { RecommendCard } from '@/components/card'
import { GridContainer } from '@/components/container'

async function fetchRecommends(gymId: string): Promise<GymRecommend[]> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}/recommends`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : []
}

async function RecommendSection({ gymId }: { gymId: string }) {
  const recommends = await fetchRecommends(gymId)

  if (!recommends.length) return null

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pb-4">
      <GridContainer minmax={480} gap={4}>
        {recommends.map((recommend, index) => (
          <RecommendCard
            key={recommend.id}
            imageUrl={recommend.imageUrl}
            title={recommend.title}
            body={recommend.body}
            isLast={index === recommends.length - 1}
          />
        ))}
      </GridContainer>
    </section>
  )
}

export default RecommendSection
