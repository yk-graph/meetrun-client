import { redirect } from 'next/navigation'

import { getGymById } from '@/actions'
import { UpdateGymForm, UpdateGymProvider } from '@/components/form'

interface Props {
  gymId: string
}

async function GymFormContents({ gymId }: Props) {
  const gym = await getGymById(gymId).then((res) => (res.success && res.data ? res.data : null))

  if (!gym) {
    redirect('/admin/gyms')
  }

  return (
    <UpdateGymProvider gymData={gym}>
      <h2 className="pb-2 mb-4 border-b border-slate-300">基本情報</h2>
      <UpdateGymForm />
    </UpdateGymProvider>
  )
}

export default GymFormContents
