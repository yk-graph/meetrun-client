import { CreateProgramProvider, ProgramForm } from '@/components/form'

export default async function AdminProgramCreatePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">プログラム作成</h1>
      <CreateProgramProvider>
        <ProgramForm type="create" />
      </CreateProgramProvider>
    </section>
  )
}
