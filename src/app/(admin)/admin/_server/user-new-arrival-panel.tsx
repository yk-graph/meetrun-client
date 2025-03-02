import { getUsertIds } from '@/actions'
import { AdminPanelContainer } from '@/components/container'
import { AdminPanelRow } from '@/components/row'
import { UserIndexResponse } from '@/types'
import { convertDateToJST } from '@/utils'

async function fetchUsers(): Promise<UserIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/users?take=10`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function UserNewArrivalPanel() {
  const users = await fetchUsers()
  const userCount = await getUsertIds().then((res) => (res ? res.length : 0))

  // createdAtが1週間以内のユーザーを抽出
  const filteredUsers = users.filter(
    (user) => new Date(user.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  )

  return (
    <AdminPanelContainer title={`現在の登録ユーザー ${userCount}名`}>
      <div className="space-y-2">
        <p className="text-xs text-stone-500 font-hPro6">1週間以内に登録したユーザー {users.length || 0}名</p>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <AdminPanelRow
              key={user.id}
              title={user.name}
              result={convertDateToJST(user.createdAt)}
              href={`/admin/users?keyword=${user.name}`}
            />
          ))
        ) : (
          <p className="text-xs text-stone-500">該当するユーザーはいません</p>
        )}
      </div>
    </AdminPanelContainer>
  )
}

export default UserNewArrivalPanel
