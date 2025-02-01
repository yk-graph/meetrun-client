import Image from 'next/image'
import Link from 'next/link'

interface Props {
  href: string
  src: string
  title: string
}

export const GymIndexCard = ({ href, src, title }: Props) => {
  return (
    <Link href={href} prefetch className="relative aspect-video rounded-md overflow-hidden group">
      <Image src={src} alt="カバー画像" fill sizes="100%" priority={true} className="absolute inset-0 object-cover" />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/0 transition group-hover:duration-300" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex items-center px-4">
        <h3 className="text-white text-center font-bold">{title}</h3>
      </div>
    </Link>
  )
}
