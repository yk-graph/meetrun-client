import { auth } from '@/lib/auth'
import { getUserById } from '@/services/user'
import { FirstViewSection, UserDataSection } from './_sections'

export default async function MyPage() {
  const session = await auth()
  const user = session && (await getUserById(session.user.id)) // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがundefinedの場合は考慮しなくて良い

  return (
    <>
      <FirstViewSection user={user!} />
      <UserDataSection user={user!} />
    </>
  )
}
