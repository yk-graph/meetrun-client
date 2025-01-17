import Link from 'next/link'

import { getUsersByTake } from '@/actions'
import { UserIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { Button } from '@/components/ui/button'

export const TopPageMemberSection = async () => {
  const users = await getUsersByTake(12)

  return (
    <section className="py-8 sm:py-16 bg-white">
      <div className="m-container mx-auto">
        <Heading tag="h2" text="参加中のメンバー" subText="MeetRun Member" />
        {users.success ? (
          <div className="flex flex-col gap-y-8">
            <GridContainer minmax={240} gap={4}>
              {users.data.map((user) => (
                <UserIndexCard key={user.id} user={user} />
              ))}
            </GridContainer>
            <div className="flex justify-center">
              <Button size={'sm'} variant={'outline'}>
                <Link href="/users">その他のメンバーを探す</Link>
              </Button>
            </div>
          </div>
        ) : (
          <p>Coming Soon...!</p>
        )}
      </div>
    </section>
  )
}
