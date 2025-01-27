import { CreateGymProvider, GymForm } from '@/components/form'

export default async function AdminGymCreatePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム作成</h1>
      <CreateGymProvider>
        <GymForm type="create" />
      </CreateGymProvider>
    </section>
  )
}
