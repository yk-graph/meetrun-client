import { Age, Category, Gender, Job, PrismaClient, UserRole } from '@prisma/client'

import activeAreaData from '../src/data/activeArea.json'
import contentDate from '../src/data/content.json'
import gymData from '../src/data/gym.json'
import gymRecommendData from '../src/data/gymRecommend.json'
import gymStationData from '../src/data/gymStation.json'
import programData from '../src/data/program.json'
import staffData from '../src/data/staff.json'
import userData from '../src/data/user.json'

const prisma = new PrismaClient()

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

// ユーザーの活動エリア
async function createActiveAreas() {
  for (const data of activeAreaData) {
    await prisma.activeArea.create({
      data: {
        ...data,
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
      },
    })
  }
}

// ジムスタッフのデータ
async function createStaff() {
  for (const data of staffData) {
    await prisma.staff.create({
      data: {
        ...data,
      },
    })
  }
}

// ジムの補足情報
async function createGynRecommends() {
  for (const data of gymRecommendData) {
    await prisma.gymRecommend.create({
      data: {
        ...data,
      },
    })
  }
}

// ジムの駅情報
async function createGymStations() {
  for (const data of gymStationData) {
    await prisma.gymStation.create({
      data: {
        ...data,
      },
    })
  }
}

// プログラム情報
async function createPrograms() {
  for (const data of programData) {
    await prisma.program.create({
      data: {
        ...data,
        category: data.category as Category,
      },
    })
  }
}

// ジムとプログラムの紐づけ（コンテンツ）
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
  // await createActiveAreas()
  // await createGyms()
  // await createStaff()
  // await createGynRecommends()
  // await createGymStations()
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
