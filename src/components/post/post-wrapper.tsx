'use client'

interface PostWrapperProps {
  children: React.ReactNode
}

const PostWrapper = ({ children }: PostWrapperProps) => {
  return (
    <div className="grid grid-cols min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
      {children}
    </div>
  )
}

export default PostWrapper
