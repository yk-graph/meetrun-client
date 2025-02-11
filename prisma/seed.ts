import { Age, Category, Gender, Job, PrismaClient, UserRole } from '@prisma/client'

import contentDate from './data/content.json'
import gymData from './data/gym.json'
import programData from './data/program.json'
import userData from './data/user.json'

const prisma = new PrismaClient()

// 1. Users 2. ActiveAreas
async function createUsers() {
  for (const data of userData) {
    await prisma.user.create({
      data: {
        ...data,
        role: data.role as UserRole,
        gender: data.gender as Gender,
        age: data.age as Age,
        job: data.job as Job,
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

// 3. Gyms 4. Staffs 5. Stations 6. Recommends
async function createGyms() {
  for (const data of gymData) {
    await prisma.gym.create({
      data: {
        ...data,
        staffs: {
          createMany: {
            data: data.staffs.map((staff) => ({
              userId: staff.userId,
            })),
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
            data: data.recommends.map((recommend) => ({
              id: recommend.id,
              title: recommend.title,
              body: recommend.body,
              imageUrl: recommend.imageUrl,
            })),
          },
        },
      },
    })
  }
}

// 7. Programs 8. Notes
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

// 9. Contents
async function createContents() {
  for (const data of contentDate) {
    await prisma.content.create({
      data: {
        ...data,
      },
    })
  }
}

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createUsers()
  // await createGyms()
  // await createPrograms()
  // await createContents()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
