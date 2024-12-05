import Image from 'next/image'

interface Props {
  imageUrl: string
  imageAlt: string
  title: string
  gymName: string
  schedule: string
  actionContent?: React.ReactNode
}

export const MyProgramCard = ({ imageUrl, imageAlt, title, gymName, schedule, actionContent }: Props) => {
  return (
    <div className="min-h-24 h-fit w-full flex bg-white rounded-md shadow-lg overflow-hidden">
      <div className="relative w-20 sm:w-40">
        <Image src={imageUrl} alt={imageAlt} fill sizes="100%" priority={true} className="absolute object-cover" />
      </div>
      <div className="flex items-center flex-1 py-2 px-4">
        <div className="flex-1 py-2 space-y-1">
          <h3 className="text-lg font-bold leading-5">
            {title}
            <br />
            <span className="text-sm font-bold">MeetRun{gymName}</span>
          </h3>
          <p className="text-sm text-gray-500 font-bold">{schedule}</p>
        </div>
        {actionContent}
      </div>
    </div>
  )
}
