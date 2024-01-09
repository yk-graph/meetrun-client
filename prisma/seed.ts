import { PrismaClient } from '@prisma/client'

import userData from './data/usersData'
import prefectureData from './data/prefectureData'
import cityData from './data/cityData'
import jobData from './data/jobData'
import userJobData from './data/userJobData'
import activeAreaData from './data/activeAreaData'

const prisma = new PrismaClient()

// テストユーザーの作成
async function createUsers() {
  for (const user of userData) {
    await prisma.user.create({
      data: {
        ...user,
        createdAt: new Date(user.createdAt),
        updatedAt: new Date(user.updatedAt),
      },
    })
  }
}

// 都道府県マスタデータ
async function createPrefectures() {
  for (const data of prefectureData) {
    await prisma.prefecture.create({
      data,
    })
  }
}

// 市区町村マスタデータ
async function createCities() {
  for (const data of cityData) {
    await prisma.city.create({
      data,
    })
  }
}

// 職業マスタデータ
async function createJobs() {
  for (const data of jobData) {
    await prisma.job.create({
      data,
    })
  }
}

// ユーザーの職業データ
async function createUserJobs() {
  for (const data of userJobData) {
    await prisma.userJob.create({
      data,
    })
  }
}

// ユーザーの活動エリアデータ
async function createActiveAreas() {
  for (const data of activeAreaData) {
    await prisma.activeArea.create({
      data,
    })
  }
}

async function main() {
  // await createUsers()
  // await createPrefectures()
  // await createCities()
  // await createJobs()
  // await createUserJobs()
  await createActiveAreas()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
