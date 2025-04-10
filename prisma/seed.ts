import { Age, Category, Gender, Job, PrismaClient, UserRole } from '@prisma/client'

import contentDate from './data/content.json'
import gymData from './data/gym.json'
import programData from './data/program.json'
import userData from './data/user.json'
import entryData from './data/entry.json'
import matchData from './data/match.json'

const prisma = new PrismaClient()

// 1. Users 2. ActiveAreas 3. Stories
async function createUsers() {
  for (const data of userData) {
    await prisma.user.create({
      data: {
        ...data,
        role: data.role as UserRole,
        gender: data.gender as Gender,
        age: data.age as Age,
        job: data.job as Job,
        avatarUrl: data.avatarUrl || '/image/common/default-user.png',
        activeAreas: {
          createMany: {
            data: data.activeAreas.map((area) => ({
              prefectureCode: area.prefectureCode,
              cityCode: area.cityCode,
            })),
          },
        },
      },
    })
  }
}

// 4. Gyms 5. Staffs 6. Stations 7. Recommends
async function createGyms() {
  for (const data of gymData) {
    await prisma.gym.create({
      data: {
        id: data.id,
        name: data.name,
        subName: data.subName,
        tagline: data.tagline,
        imageUrl: data.imageUrl,
        info: data.info,
        location: data.location,
        prefectureCode: data.prefectureCode,
        cityCode: data.cityCode,
        lat: data.lat,
        lng: data.lng,
        locatinLink: data.locatinLink,
        snsLink: data.snsLink,
        externalLink: data.externalLink,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        staffs: {
          createMany: {
            data: [
              {
                userId: 'MKitamura',
              },
            ],
          },
        },
        stations: {
          createMany: {
            data: data.stations.map((station) => ({
              companyCode: station.companyCode,
              lineCode: station.lineCode,
              stationCode: station.stationCode,
            })),
          },
        },
        recommends: {
          createMany: {
            data: [
              {
                title: '仲間と痩せたい、若返りたい',
                body: '1人じゃ続かないダイエット、アンチエイジング。\n\nミートランはみんなでやるから続く。\n\nミートランでは一緒にダイエット、アンチエイジングする仲間があなたの参加を待ってます。',
                imageUrl:
                  'https://storage.googleapis.com/meetrun-test/gym-recommends/322c16a9-a05c-42a1-8fb9-93e126be2fd4',
              },
              {
                title: '好きな時間に',
                body: 'ミートランでは24時間いつでも好きな時に運動できる体制を整えています。',
                imageUrl:
                  'https://storage.googleapis.com/meetrun-test/gym-recommends/1d84db65-ec4c-4fbf-adcd-3b53587edf9f',
              },
              {
                title: '元アスリートとエクササイズ',
                body: 'ミートランでプログラムを提供している方は元アスリートが中心。\n\nスポーツを極めた方との運動はあなたを新しい次元に導きます。',
                imageUrl:
                  'https://storage.googleapis.com/meetrun-test/gym-recommends/3e4e0877-caef-4c90-b6af-8dbbc19f373c',
              },
            ],
          },
        },

        // ...data,
        // staffs: {
        //   createMany: {
        //     data: data.staffs.map((staff) => ({
        //       userId: staff.userId,
        //     })),
        //   },
        // },
        // stations: {
        //   createMany: {
        //     data: data.stations.map((station) => ({
        //       companyCode: station.companyCode,
        //       lineCode: station.lineCode,
        //       stationCode: station.stationCode,
        //     })),
        //   },
        // },
        // recommends: {
        //   createMany: {
        //     data: data.recommends.map((recommend) => ({
        //       title: recommend.title,
        //       body: recommend.body,
        //       imageUrl: recommend.imageUrl,
        //     })),
        //   },
        // },
      },
    })
  }
}

// 8. Programs 9. Notes
async function createPrograms() {
  for (const data of programData) {
    await prisma.program.create({
      data: {
        ...data,
        category: data.category as Category,
        notes: {
          createMany: {
            data: data.notes.map((note) => ({
              id: note.id,
              title: note.title,
              body: note.body,
              imageUrl: note.imageUrl,
            })),
          },
        },
      },
    })
  }
}

// 10. Contents
async function createContents() {
  for (const data of contentDate) {
    await prisma.content.create({
      data: {
        ...data,
        gymId: data.gymId,
        programId: data.programId,
      },
    })
  }

  // const gymData = await prisma.gym.findMany({
  //   select: { id: true },
  // })
  // const gymIds = gymData.map((gym) => gym.id)

  // const adachiData = await prisma.gym.findMany({
  //   where: { cityCode: 13121 },
  //   select: { id: true },
  // })
  // const adachiGymIds = adachiData.map((gym) => gym.id)

  // const programIds = ['6S7SgrqsB1', 'BLowk6WTpy', 'Ldq0KV97nG', 'PRdwHBq2EE', '8Vum3MWtQB', 'MOK3pO2slu', 'Nh7Hj2wlzt']
  // const adachiIds = [
  //   'k3mxQIXH1k',
  //   'tSLUXz0pW7',
  //   'jxnSAj4LtO',
  //   '25Cp3gx3My',
  //   'RM58aLlKzy',
  //   'u7D2UwixSx',
  //   'NHv8GnvphZ',
  //   'polLFyUjtb',
  //   'G8FYg9OjlP',
  //   'INrSQtyE5u',
  //   'mAwPBfibnQ',
  // ]

  // for (const gymId of gymIds) {
  //   for (const programId of programIds) {
  //     await prisma.content.create({
  //       data: {
  //         id: `${gymId}${programId}`, // Generate a unique ID
  //         gymId,
  //         programId,
  //       },
  //     })
  //   }
  // }

  // // 南千住
  // await prisma.content.create({
  //   data: {
  //     id: `E2NrYaxmJG6IjC11opNI`, // Generate a unique ID
  //     gymId: 'E2NrYaxmJG',
  //     programId: '6IjC11opNI',
  //   },
  // })

  // // 北千住
  // await prisma.content.create({
  //   data: {
  //     id: `Kh1yxv1zxuzrVVliJqeT`, // Generate a unique ID
  //     gymId: 'Kh1yxv1zxu',
  //     programId: 'zrVVliJqeT',
  //   },
  // })

  // 高尾
  // await prisma.content.create({
  //   data: {
  //     id: `VCdUpUh4chdqNIA8qflK`, // Generate a unique ID
  //     gymId: 'VCdUpUh4ch',
  //     programId: 'dqNIA8qflK',
  //   },
  // })
}

// 11. Entries
// async function createEntries() {
//   for (const data of entryData) {
//     await prisma.entry.create({
//       data: {
//         ...data,
//       },
//     })
//   }
// }

// 12. Mathes
// async function createMatches() {
//   for (const data of matchData) {
//     await prisma.match.create({
//       data: {
//         ...data,
//       },
//     })
//   }
// }

async function updateUsers() {
  for (const data of userData) {
    await prisma.user.update({
      where: {
        id: data.id,
      },
      data: {
        profile: data.profile,
        company: data.company,
      },
    })
  }
}

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  await createUsers()
  await createGyms()
  await createPrograms()
  await createContents()
  // await createEntries()
  // await createMatches()
  // await updateUsers()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
