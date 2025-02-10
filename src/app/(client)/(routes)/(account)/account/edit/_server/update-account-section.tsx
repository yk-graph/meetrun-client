import { AccountForm, UpdateAccountProvider, UserForm } from '@/components/form'
import { type UserResponse } from '@/types'

async function fetchUser(userId: string): Promise<UserResponse | null> {
  const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function UpdateAccountSection({ userId }: { userId: string }) {
  const user = await fetchUser(userId)

  if (!user) {
    return null
  }

  return (
    <section className="space-y-4">
      <UpdateAccountProvider user={user}>
        <AccountForm />
      </UpdateAccountProvider>
    </section>
  )
}

export default UpdateAccountSection
