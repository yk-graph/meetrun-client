import Link from 'next/link'

import { getEventsInTourCategory } from '@/actions'
import { EventIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { Button } from '@/components/ui/button'

export const TopPageTourSection = async () => {
  const tourCategoryEvents = await getEventsInTourCategory()

  return (
    <section className="py-8 sm:py-16 bg-slate-50">
      <div className="m-container mx-auto">
        <Heading tag="h2" text="ランニングツアー" subText="Runing Tour" />
        {tourCategoryEvents.success ? (
          <div className="flex flex-col gap-y-8">
            <GridContainer minmax={320} gap={8}>
              {tourCategoryEvents.data.map((event, index) => (
                <EventIndexCard key={index} event={event} />
              ))}
            </GridContainer>
            <div className="flex justify-center">
              <Button size={'sm'} variant={'outline'}>
                <Link href="/events">その他のツアーを探す</Link>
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
