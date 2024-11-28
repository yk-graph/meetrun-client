import { Separator } from '@/components/ui/separator'

interface Props {
  previewContent: React.ReactNode
  submitContent: React.ReactNode
}

export const ProgramPreviewSection = ({ previewContent, submitContent }: Props) => {
  return (
    <section>
      <p className="text-sm text-center pb-8 sm:pb-16">ここから下はプレビュー画面です</p>
      <div id="preview" className="my-0 mx-[calc(50%-50vw)] w-screen">
        {previewContent}
      </div>
      <Separator />
      {submitContent}
    </section>
  )
}
