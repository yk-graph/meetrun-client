import { getUserById } from '@/actions/users'
import { notFound } from 'next/navigation'

const UserPage = async ({ params }: { params: { userId: string } }) => {
  const user = await getUserById(params.userId)

  if (!user) {
    return notFound()
  }

  return <div>UserPage</div>
}

export default UserPage
