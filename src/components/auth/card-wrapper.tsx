'use client'

import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'

interface CardWrapperProps {
  children: React.ReactNode
  headerLabel: string
  footerLabel: string
  footerHref: string
}

const CardWrapper = ({ children, headerLabel, footerLabel, footerHref }: CardWrapperProps) => {
  return (
    <Card className="rounded shadow-md">
      <CardHeader className="text-2xl text-center font-bold">{headerLabel}</CardHeader>
      <CardContent>{children}</CardContent>
      <CardFooter className="justify-center">
        <Button size="sm" variant="link">
          <Link href={footerHref}>{footerLabel}</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

export default CardWrapper
