'use client'

interface MypagePostWrapperProps {
  children: React.ReactNode
}

const MypagePostWrapper = ({ children }: MypagePostWrapperProps) => {
  return <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">{children}</div>
}

export default MypagePostWrapper
