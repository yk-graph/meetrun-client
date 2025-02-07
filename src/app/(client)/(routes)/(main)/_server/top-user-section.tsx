import { UserIndexCard } from '@/components/card'
import { GridContainer } from '@/components/container'
import { UserIndexResponse } from '@/types'

async function fetchUsers(): Promise<UserIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/users?take=8`, {
    next: { revalidate: 60 },
  })

  return await res.json()
}

async function TopUserSection() {
  const users = await fetchUsers()

  if (!users || !users.length) {
    return <p className="text-sm text-stone-500">Sorry... No users!!</p>
  }

  return (
    <GridContainer minmax={160} gap={4}>
      {users.map((user) => (
        <UserIndexCard key={user.id} user={user} />
      ))}
    </GridContainer>
  )
}
export default TopUserSection
