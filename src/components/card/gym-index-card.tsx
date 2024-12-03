import Link from 'next/link'
import Image from 'next/image'

interface Props {
  href: string
  src: string
  heading: string
}

export const GymIndexCard = ({ href, src, heading }: Props) => {
  return (
    <Link href={href} className="relative w-40 aspect-video rounded-md overflow-hidden group">
      <Image src={src} alt="カバー画像" fill sizes="100%" priority={true} className="absolute inset-0 object-cover" />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/0 transition group-hover:duration-300" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex items-center">
        <h3 className="text-white text-center font-bold">
          MeetRun
          <br />
          {heading}
        </h3>
      </div>
    </Link>
  )
}
