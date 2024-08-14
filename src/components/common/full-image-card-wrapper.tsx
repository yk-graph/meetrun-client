import Image from 'next/image'
import Link from 'next/link'
import { ReactNode } from 'react'

interface FullImageCardWrapperProps {
  imageUrl: string
  href: string
  children: ReactNode
}

export function FullImageCardWrapper({ imageUrl, href, children }: FullImageCardWrapperProps) {
  return (
    <Link href={href} className="relative overflow-hidden aspect-video rounded-lg group cursor-pointer">
      <Image
        src={imageUrl}
        alt="cover"
        fill
        sizes="100%"
        className="object-cover rounded-lg group-hover:scale-110 transition duration-300 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition duration-300 ease-in-out" />
      <div className="absolute inset-0 p-2">{children}</div>
    </Link>
  )
}
