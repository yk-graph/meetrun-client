interface HeadingProps {
  title: string
  description?: string
  tag: 'h1' | 'h2' | 'h3'
}

export const Heading = ({ title, description, tag }: HeadingProps) => {
  return (
    <div className="h-fit w-full">
      {tag === 'h1' && <h1 className="text-xl font-bold">{title}</h1>}
      {tag === 'h2' && <h2 className="text-lg font-bold">{title}</h2>}
      {tag === 'h3' && <h3 className="text-base font-bold">{title}</h3>}
      {description && <p className="text-sm text-gray-500 mt-1 break-words whitespace-pre-wrap">{description}</p>}
    </div>
  )
}
