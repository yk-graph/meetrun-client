interface Props {
  children: React.ReactNode
}

export const FormInputContainer = ({ children }: Props) => {
  return <div className="space-y-4 mb-4">{children}</div>
}
