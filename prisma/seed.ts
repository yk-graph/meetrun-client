import { Category, PrismaClient, ProgramType } from '@prisma/client'

import prefectureData from '../data/prefecture.json'
import cityData from '../data/city.json'
import gymData from '../data/gym.json'
import regularProgramData from '../data/regular-program.json'

const prisma = new PrismaClient()

// 都道府県マスタデータ
async function createMasterPrefectures() {
  for (const data of prefectureData) {
    await prisma.prefecture.create({
      data,
    })
  }
}

// 市区町村マスタデータ
async function createMasterCities() {
  for (const data of cityData) {
    await prisma.city.create({
      data,
    })
  }
}

// ジム情報のデータ
async function createGyms() {
  for (const data of gymData) {
    await prisma.gym.create({
      data,
    })
  }
}

// 定期開催プログラムのデータ
async function createRegularPrograms() {
  for (const data of regularProgramData) {
    await prisma.program.create({
      data: {
        ...data,
        category: data.category as Category,
        type: data.type as ProgramType,
        schedules: {
          create: data.schedules.weekdays.map((weekday) => ({
            weekday,
            startHour: data.schedules.startHour,
            startMinute: data.schedules.startMinute,
            limitHour: data.schedules.limitHour,
            limitMinute: data.schedules.limitMinute,
          })),
        },
        notes: {
          create: data.notes.map((note) => ({
            title: note.title,
            content: note.content,
          })),
        },
      },
    })
  }
}

// 定期開催のジムプログラム
async function createRegularGymPrograms() {
  const gymIds = gymData.map((gym) => gym.id)

  for (const gymId of gymIds) {
    for (const data of regularProgramData) {
      await prisma.gymProgram.create({
        data: {
          gymId,
          programId: data.id,
        },
      })
    }
  }
}

// ジムスタッフのデータ
async function createGymStaff() {
  const gymIds = gymData.map((gym) => gym.id)

  for (const gymId of gymIds) {
    await prisma.gymStaff.create({
      data: {
        gymId,
        userId: 'MeetRun',
      },
    })
  }
}

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createMasterPrefectures()
  // await createMasterCities()
  // await createGyms()
  // await createRegularPrograms()
  // await createRegularGymPrograms()
  // await createGymStaff()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
