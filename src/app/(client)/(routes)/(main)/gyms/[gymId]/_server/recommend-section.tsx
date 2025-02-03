import Image from 'next/image'
import { GymRecommend } from '@prisma/client'

import { GridContainer } from '@/components/container'
import { DetailHoverCard } from '@/components/card'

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
    <section className="sm:-mt-8">
      <GridContainer minmax={320} gap={4}>
        {recommends.map((recommend) => (
          <DetailHoverCard
            key={recommend.id}
            imageUrl={recommend.imageUrl}
            title={recommend.title}
            body={recommend.body}
          />
        ))}
      </GridContainer>
    </section>
  )
}

export default RecommendSection
