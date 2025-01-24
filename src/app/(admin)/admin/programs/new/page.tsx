import { CreateProgramAdminForm, CreateProgramAdminProvider } from '@/components/form'

export default async function AdminProgramNewPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">プログラム作成</h1>
      <CreateProgramAdminProvider>
        <CreateProgramAdminForm />
      </CreateProgramAdminProvider>
    </section>
  )
}
