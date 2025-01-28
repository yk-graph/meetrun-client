import { notFound } from 'next/navigation'

import { GymForm, UpdateGymProvider } from '@/components/form'
import { type GymResponse } from '@/types'

async function fetchGym(gymId: string): Promise<GymResponse | undefined> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}`, {
    cache: 'no-cache',
  })
  if (!res.ok) return undefined
  return await res.json()
}

export default async function AdminGymUpdatePage({ params }: { params: { gymId: string } }) {
  const gym = await fetchGym(params.gymId)

  if (!gym) {
    notFound()
  }

  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム修正</h1>
      <UpdateGymProvider gym={gym}>
        <GymForm type="update" />
      </UpdateGymProvider>
    </section>
  )
}
