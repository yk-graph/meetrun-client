interface GymProgramPageProps {
  params: {
    gymId: string
    programId: string
  }
}

const GymProgramPage = async ({ params }: GymProgramPageProps) => {
  const { gymId, programId } = params

  return (
    <div>
      <h1>{gymId}</h1>
      <h2>{programId}</h2>
    </div>
  )
}

export default GymProgramPage
