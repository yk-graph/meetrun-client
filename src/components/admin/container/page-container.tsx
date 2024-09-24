interface PageContainerProps {
  children: React.ReactNode
}

export const PageContainer = ({ children }: PageContainerProps) => {
  return <div className="h-full space-y-8">{children}</div>
}
