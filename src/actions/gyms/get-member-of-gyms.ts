'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const getMemberOfGyms = async () => {
  const session = await auth()

  if (!session) {
    return null
  }

  // try {
  //   const memberOfGyms = await prisma.member.findMany({
  //     where: {
  //       userId: session.user.id,
  //     },
  //     select: {
  //       gym: true,
  //     },
  //   })

  //   if (!memberOfGyms) {
  //     return null
  //   }

  //   const gyms = memberOfGyms.map((memberOfGym) => memberOfGym.gym)

  //   return gyms
  // } catch {
  //   return null
  // }
}
