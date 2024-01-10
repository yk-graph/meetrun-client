import Link from 'next/link'
import type { User } from '@prisma/client'

import { db } from '@/lib/db'

export default async function UsersPage() {
  const users = await db.user.findMany()

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Users Page</h1>
      <ul>
        {users.map((user: User) => (
          <Link key={user.id} href={`/users/${user.id}`}>
            <li>
              <span className="mr-2">
                {user.nameSei} {user.nameMei}
              </span>
              <span className="mr-2">{user.email}</span>
              <span className="mr-2">{user.role}</span>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  )
}
