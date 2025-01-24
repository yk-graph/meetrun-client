import { Age, Category, EventStatus, Gender, Job, PrismaClient, UserRole } from '@prisma/client'

import prefectureData from '../data/prefecture.json'
import cityData from '../data/city.json'
import userData from '../data/user.json'
import gymData from '../data/gym.json'
import programData from '../data/program.json'
// import eventData from '../data/date/weekday-date.json' // 平日
// import eventData from '../data/date/weekend-date.json' // 週末
// import eventData from '../data/date/monday-date.json' // 月曜日
// import eventData from '../data/date/tuesday-date.json' // 火曜日
// import eventData from '../data/date/wednesday-date.json' // 水曜日
// import eventData from '../data/date/thursday-date.json' // 木曜日
// import eventData from '../data/date/friday-date.json' // 金曜日
// import eventData from '../data/date/saturday-date.json' // 土曜日
// import eventData from '../data/date/sunday-date.json' // 日曜日
import eventData from '../data/date/origin-date.json' // オリジナル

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
  const userIds = userData.map((user) => user.id)
  const tokyoCityCodes = cityData.filter((city) => city.prefectureCode === '13').map((city) => city.code)

  for (const id of userIds) {
    await prisma.activeArea.create({
      data: {
        userId: id,
        prefectureCode: '13',
        cityCode: tokyoCityCodes[Math.floor(Math.random() * tokyoCityCodes.length)],
      },
    })
  }
}

// ジム情報のデータ
async function createGyms() {
  for (const data of gymData) {
    await prisma.gym.create({
      data: {
        ...data,
        prefectureCode: data.prefectureCode.toString(),
        cityCode: data.cityCode.toString(),
        metaTitle: data.name,
        metaDescription: data.tagline,
      },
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
        metaTitle: data.title,
        metaDescription: data.description,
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
  const gymIds = gymData.map((gym) => gym.id) // 全てのジム
  // const gymIds = gymData.filter((gym) => gym.cityCode === '13106').map((gym) => gym.id) // 東京都台東区のジム
  // const gymIds = gymData.filter((gym) => gym.cityCode === '13121').map((gym) => gym.id) // 東京都足立区のジム
  // const gymIds = gymData.filter((gym) => gym.cityCode === '13103').map((gym) => gym.id) // 東京都港区のジム
  // const gymIds = gymData.filter((gym) => gym.cityCode === '13113').map((gym) => gym.id) // 東京都渋谷区のジム
  // const gymIds = ['4T4U5Bx9Fk'] // MeetRun東京
  // const gymIds = ['NKot8z60v2'] // MeetRun北千住
  // const gymIds = ['m3Cr4AT9IJ'] // MeetRun高尾
  // const gymIds = ['KXqsRdrhj6'] // MeetRun上野
  // const gymIds = ['StVAOvNGJK'] // MeetRun浅草
  // const gymIds = ['eCKb0s9xXe'] // MeetRun蔵前
  // const gymIds = [
  //   'T5Tt4LlJOv',
  //   'ZfDHND9ntx',
  //   '4tpOFmPl3p',
  //   '86KGSYZx4X',
  //   '7LWEKKCZVh',
  //   'YJsGcbbrR9',
  //   'OZ4xDYUgww',
  //   'Tfp4IDSaxc',
  //   'HmEqZqip5n',
  //   '4T4U5Bx9Fk',
  //   'V8sjggO1tZ',
  //   '9uOIAO0Dj6',
  //   'aNCrW8PO6m',
  //   'KXqsRdrhj6',
  //   'VMQhyvkifB',
  //   '5GMWUhaE1h',
  //   'JJxVV4HXAa',
  //   '4pB5hgqwhk',
  //   'UNrEGoDw6k',
  //   'Ez8RHIjHri',
  //   'lYeuiwLeX2',
  //   'OUANY2I2pF',
  //   '7o4FFAMWhL',
  //   'Z4NIDbm3ak',
  //   'mAQiyFn8Ty',
  //   '7HxdtwSM8r',
  //   'CAN4qwWR7k',
  // ] // 山手線駅名のジム（代々木と浜松町がない）

  for (const gymId of gymIds) {
    // for (const data of programData) {
    for (const data of [
      'weekday-morning-fitness',
      'weekday-noon-fitness',
      'weekday-evening-fitness',
      'personal-outdoor-woekout',
      'childcare-father-running',
      'career-meet-running',
    ]) {
      await prisma.gymProgram.create({
        data: {
          gymId,
          programId: data,
          // programId: 'denmark-running',
          // programId: 'baseball-catch',
          // programId: 'new-year-running',
          // programId: 'urban-tokyo-running',
          // programId: 'kitasenju-running-tour',
          // programId: 'arakawa-to-tokyo-sea',
          // programId: 'takao-trail-running',
          // programId: 'midnight-tokyo-running',
          // programId: 'ueno-sauna-running',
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
        userId: 'MKitamura',
      },
    })
  }
}

// イベントのデータ
async function createEvents() {
  // まず全てのGymProgramを取得
  const gymPrograms = await prisma.gymProgram.findMany({
    where: {
      // programId: 'weekday-morning-fitness',
      // programId: 'weekday-noon-fitness',
      // programId: 'weekday-evening-fitness',
      // programId: 'personal-outdoor-woekout',
      // programId: 'childcare-father-running',
      // programId: 'career-meet-running',
      // programId: 'kitasenju-running-tour',
      // programId: 'arakawa-to-tokyo-sea',
      // programId: 'new-year-running',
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
      const startJSTString = `${dateStr}T06:00:00`
      const limitJSTString = `${dateStr}T04:00:00`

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

async function updateUserData() {
  const userIds = userData.filter((user) => !['MKitamura', 'YkGraph'].includes(user.id)).map((user) => user.id)

  for (const id of userIds) {
    await prisma.user.update({
      where: { id },
      data: {
        isDammy: true,
      },
    })
  }
}

async function deleteEvents() {
  // const limitDate = new Date('2024-12-31T23:59:59')
  const limitDate = new Date('2025-02-01T00:00:00')

  const beforeEventCount = await prisma.event.count()
  console.log('beforeEventCount:', beforeEventCount)

  // 1. limitDate以前のイベントを削除
  // await prisma.event.deleteMany({
  //   where: {
  //     startAt: {
  //       lt: limitDate,
  //     },
  //   },
  // })
  // 2. limitDate以降のイベントを削除
  await prisma.event.deleteMany({
    where: {
      startAt: {
        gte: limitDate,
      },
    },
  })

  const afterEventCount = await prisma.event.count()
  console.log('afterEventCount:', afterEventCount)
}

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createMasterPrefectures()
  // await createMasterCities()
  // await createUsers()
  // await createActiveAreas()
  // await createGyms()
  // await createPrograms()
  await createGymPrograms()
  // await createStaff()
  // await createEvents()
  // await updateUserData()
  // await deleteEvents()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
