import { ActiveArea } from '@prisma/client'
import Link from 'next/link'

import { Avatar } from '@/components/common'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { UserIndexResponse, UserIndexSearchParams } from '@/types'
import { convertCityCodeToName, generateUserIndexQuery } from '@/utils'

async function fetchUsers(searchParams: UserIndexSearchParams): Promise<UserIndexResponse[]> {
  const query = generateUserIndexQuery({ ...searchParams, take: '2000' })

  const res = await fetch(`${process.env.API_URL}/users?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function UserResult({ ...props }: UserIndexSearchParams) {
  const users = await fetchUsers(props)

  if (!users || !users.length) {
    return <p className="text-sm text-stone-500">Sorry... No users!!</p>
  }

  const displayActiveArea = (areas: ActiveArea[]) => {
    if (!areas || !areas.length) return '未設定'
    return areas.map((area) => convertCityCodeToName(area.cityCode)).join(', ')
  }

  return (
    <Table>
      <TableCaption>ページネーション実装予定</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>ユーザー名</TableHead>
          <TableHead>ロール</TableHead>
          <TableHead>所属会社</TableHead>
          <TableHead>ポジション</TableHead>
          <TableHead>活動エリア</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            {/* ユーザー名 */}
            <TableCell>
              <Link prefetch href={`/users/${user.id}`} className="w-32 flex items-center gap-x-2">
                <Avatar src={user.avatarUrl} size={'xs'} alt="アバター画像" />
                <p className="text-sm">{user.name}</p>
              </Link>
            </TableCell>
            {/* ロール */}
            <TableCell className="text-sm min-w-24">{user.role}</TableCell>
            {/* 所属会社 */}
            <TableCell className="text-sm truncate">{user.company || '未設定'}</TableCell>
            {/* ポジション */}
            <TableCell className="text-sm truncate">{user.position || '未設定'}</TableCell>
            {/* 活動エリア */}
            <TableCell className="text-sm truncate max-w-80">{displayActiveArea(user.activeAreas)}</TableCell>
            <TableCell>
              <div className="flex gap-x-2 w-28">
                <Button size={'sm'} variant={'outline'}>
                  <Link prefetch href={`/users/${user.id}`}>
                    詳細
                  </Link>
                </Button>
                <Button size={'sm'}>
                  <Link prefetch href={`/admin/users/${user.id}/edit`}>
                    編集
                  </Link>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default UserResult
