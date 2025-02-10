import { GymForm, UpdateGymProvider } from '@/components/form'
import { type GymResponse } from '@/types'

async function fetchGym(gymId: string): Promise<GymResponse | null> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function UpdateGymSection({ gymId }: { gymId: string }) {
  const gym = await fetchGym(gymId)

  if (!gym) {
    return null
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg">ジム情報の更新</h2>
      <UpdateGymProvider gym={gym}>
        <GymForm type="update" />
      </UpdateGymProvider>
    </section>
  )
}

export default UpdateGymSection
