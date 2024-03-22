interface HeadingWithSubtitleProps {
  title: string
  subtitle: string
}

const HeadingWithSubtitle = ({ title, subtitle }: HeadingWithSubtitleProps) => (
  <div className="mb-8">
    <p className="text-secondary mb-2">{title}</p>
    <h2 className="text-2xl md:text-3xl font-bold">{subtitle}</h2>
  </div>
)

export default HeadingWithSubtitle
