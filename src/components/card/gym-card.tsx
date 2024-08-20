import Image from 'next/image'
import Link from 'next/link'

interface GymCardProps {
  name: string
  imageUrl: string
  href: string
  prefecture: string
  city: string
}

export const GymCard = ({ name, imageUrl, href, prefecture, city }: GymCardProps) => {
  return (
    <Link href={href} className="relative overflow-hidden aspect-video rounded-lg group cursor-pointer">
      <Image
        src={`/images/gym/${imageUrl}`}
        alt="cover"
        fill
        sizes="100%"
        className="object-cover rounded-lg group-hover:scale-110 transition duration-300 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition duration-300 ease-in-out" />
      <div className="absolute inset-0 p-2">
        <h3 className="h-full flex justify-center items-center sm:text-xl font-bold text-white flex-1 text-center">
          MeetRun
          <br />
          {name}
        </h3>
        <p className="absolute inset-x-0 bottom-1 w-fit mx-auto text-sm text-white font-bold">
          {prefecture} {city}
        </p>
      </div>
    </Link>
  )
}
