interface HeadingWithSubtitleProps {
  heading: string
  subTitle: string
}

export const HeadingWithSubtitle = ({ heading, subTitle }: HeadingWithSubtitleProps) => {
  return (
    <div className="mb-2 md:mb-4">
      <p className="text-sm text-yellow-700">{subTitle}</p>
      <h2 className="text-xl sm:text-lg md:text-xl font-bold">{heading}</h2>
    </div>
  )
}
