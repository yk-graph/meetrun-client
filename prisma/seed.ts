import { Age, Category, EventStatus, Gender, Job, PrismaClient, UserRole } from '@prisma/client'

import prefectureData from '../data/prefecture.json'
import cityData from '../data/city.json'
import userData from '../data/user.json'
import activeAreaData from '../data/active-area.json'
import gymData from '../data/gym.json'
import programData from '../data/program.json'
import eventData from '../data/date/weekday-date.json' // 平日
// import eventData from '../data/date/weekend-date.json' // 週末
// import eventData from '../data/date/monday-date.json' // 月曜日
// import eventData from '../data/date/tuesday-date.json' // 火曜日
// import eventData from '../data/date/wednesday-date.json' // 水曜日
// import eventData from '../data/date/thursday-date.json' // 木曜日
// import eventData from '../data/date/friday-date.json' // 金曜日
// import eventData from '../data/date/saturday-date.json' // 土曜日
// import eventData from '../data/date/sunday-date.json' // 日曜日

import { generateNanoId } from '../src/utils'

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

// ユーザー情報
async function createUsers() {
  for (const data of userData) {
    await prisma.user.create({
      data: {
        ...data,
        role: data.role as UserRole,
        gender: data.gender as Gender,
        age: data.age as Age,
        job: data.job as Job,
      },
    })
  }
}

// 活動エリア情報
async function createActiveAreas() {
  for (const data of activeAreaData) {
    await prisma.activeArea.create({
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

// プログラムのデータ
async function createPrograms() {
  for (const data of programData) {
    await prisma.program.create({
      data: {
        ...data,
        category: data.category as Category,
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
async function createGymPrograms() {
  const gymIds = gymData.map((gym) => gym.id)

  for (const gymId of gymIds) {
    for (const data of programData) {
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
async function createStaff() {
  const gymIds = gymData.map((gym) => gym.id)

  for (const gymId of gymIds) {
    await prisma.staff.create({
      data: {
        gymId,
        userId: 'MeetRun',
      },
    })
  }
}

async function createEvents() {
  // まず全てのGymProgramを取得
  const gymPrograms = await prisma.gymProgram.findMany({
    where: {
      programId: 'WeekDayFit',
      // programId: 'WeekEndFit',
      // programId: 'CatchBall',
    },
    select: {
      gymId: true,
      programId: true,
    },
  })

  // イベントデータの作成
  const eventRecords = []

  for (const gymProgram of gymPrograms) {
    for (const dateStr of eventData) {
      // 日本時間の日付文字列を作成
      const startJSTString = `${dateStr}T08:00:00+09:00`
      const limitJSTString = `${dateStr}T00:00:00+09:00`

      eventRecords.push({
        id: generateNanoId(),
        gymId: gymProgram.gymId,
        programId: gymProgram.programId,
        calenderCode: dateStr.replace(/-/g, ''),
        eventFee: '500円',
        status: 'OPEN' as EventStatus,
        startAt: new Date(startJSTString),
        limitAt: new Date(limitJSTString),
      })
    }
  }

  // バッチサイズの設定
  const batchSize = 100

  // トランザクション内でバッチ処理を実行
  for (let i = 0; i < eventRecords.length; i += batchSize) {
    const batch = eventRecords.slice(i, i + batchSize)

    await prisma.$transaction(async (tx) => {
      await tx.event.createMany({
        data: batch,
        skipDuplicates: true,
      })
    })
  }
}

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createMasterPrefectures()
  // await createMasterCities()
  // await createUsers()
  // await createActiveAreas()
  // await createGyms()
  // await createPrograms()
  // await createGymPrograms()
  // await createStaff()
  await createEvents()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
