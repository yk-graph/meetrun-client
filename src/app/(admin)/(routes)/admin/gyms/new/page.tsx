import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions'
import { CreateGymProvider } from '@/components/form'

import { CreateGymForm } from './_components/create-gym-form'

export default async function AdminGymCreatePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム作成</h1>
      <CreateGymProvider>
        <CreateGymForm />
      </CreateGymProvider>
    </section>
  )
}
