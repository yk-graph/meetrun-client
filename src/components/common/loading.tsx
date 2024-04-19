const Loading = () => {
  return (
    <div className="flex justify-center my-20 space-x-3 w-full">
      <div className="animate-ping  h-2 w-2 bg-primary rounded-full delay-50"></div>
      <div className="animate-ping  h-2 w-2 bg-primary rounded-full delay-100"></div>
      <div className="animate-ping  h-2 w-2 bg-primary rounded-full delay-150"></div>
    </div>
  )
}

export default Loading
