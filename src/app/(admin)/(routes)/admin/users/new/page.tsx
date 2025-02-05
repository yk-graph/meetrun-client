import { CreateUserProvider, UserForm } from '@/components/form'

export default async function AdminGymCreatePage() {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-lg">ジム作成</h1>
        <p className="text-xs text-stone-500">
          初期のパスワードは自動で <span className="font-hPro6">password</span> になります
        </p>
      </div>
      <CreateUserProvider>
        <UserForm type="create" />
      </CreateUserProvider>
    </section>
  )
}
