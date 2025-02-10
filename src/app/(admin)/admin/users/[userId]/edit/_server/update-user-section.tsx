import { UpdateUserProvider, UserForm } from '@/components/form'
import { type UserResponse } from '@/types'

async function fetchUser(userId: string): Promise<UserResponse | null> {
  const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function UpdateUserSection({ userId }: { userId: string }) {
  const user = await fetchUser(userId)

  if (!user) {
    return null
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg">ユーザー情報の更新</h2>
      <UpdateUserProvider user={user}>
        <UserForm type="update" />
      </UpdateUserProvider>
    </section>
  )
}

export default UpdateUserSection
