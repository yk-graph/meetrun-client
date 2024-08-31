'use server'

import { prisma } from '@/lib/prisma'

export const getGymById = async (id: string) => {
  // try {
  //   const gym = await prisma.gym.findUnique({
  //     where: {
  //       id,
  //     },
  //     include: {
  //       gymPrograms: {
  //         select: {
  //           program: {
  //             select: {
  //               id: true,
  //               title: true,
  //               imageUrl: true,
  //               message: true,
  //               category: {
  //                 select: {
  //                   label: true,
  //                 },
  //               },
  //               supervisor: {
  //                 select: {
  //                   user: {
  //                     select: {
  //                       avatarUrl: true,
  //                     },
  //                   },
  //                 },
  //               },
  //             },
  //           },
  //         },
  //       },
  //       staffs: {
  //         select: {
  //           user: true,
  //         },
  //       },
  //       members: {
  //         select: {
  //           userId: true,
  //           user: {
  //             select: {
  //               id: true,
  //               name: true,
  //               age: true,
  //               jobs: true,
  //               activeAreas: true,
  //               avatarUrl: true,
  //             },
  //           },
  //         },
  //       },
  //     },
  //   })
  //   return gym
  // } catch {
  //   return null
  // }
}
