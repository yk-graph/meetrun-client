import { ReactNode } from 'react'

interface SubmitFieldProps {
  children: ReactNode
}

export const SubmitField = ({ children }: SubmitFieldProps) => {
  return <div className="mt-4 w-full">{children}</div>
}
