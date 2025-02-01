import { notFound } from 'next/navigation'

import { GymForm, UpdateGymProvider } from '@/components/form'
import { type GymResponse } from '@/types'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

async function fetchGym(gymId: string): Promise<GymResponse | null> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

export default async function AdminGymUpdatePage({ params }: { params: { gymId: string } }) {
  const gym = await fetchGym(params.gymId)

  if (!gym) {
    notFound()
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg">ジム情報の更新</h1>
        <Button size={'sm'}>
          <Link href={`/admin/gyms/${params.gymId}/contents`}>プログラムと連携</Link>
        </Button>
      </div>
      <UpdateGymProvider gym={gym}>
        <GymForm type="update" />
      </UpdateGymProvider>
    </section>
  )
}
