import { PrismaClient } from '@prisma/client'

import userData from './data/userData'
import prefectureData from './data/prefectureData'
import cityData from './data/cityData'
import masterJobData from './data/masterJobData'
import masterCategoryData from './data/masterCategoryData'
import userJobData from './data/userJobData'
import activeAreaData from './data/activeAreaData'
import allGymIdData from './data/staffData'

const prisma = new PrismaClient()

// 都道府県マスタデータ
async function createMasterPrefectures() {
  for (const data of prefectureData) {
    await prisma.masterPrefecture.create({
      data,
    })
  }
}

// 市区町村マスタデータ
async function createMasterCities() {
  for (const data of cityData) {
    await prisma.masterCity.create({
      data,
    })
  }
}

// 職業マスタデータ
async function createMasterJobs() {
  for (const data of masterJobData) {
    await prisma.masterJob.create({
      data,
    })
  }
}

// カテゴリーマスタデータ
async function createMasterCategories() {
  for (const data of masterCategoryData) {
    await prisma.masterCategory.create({
      data,
    })
  }
}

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

// ユーザーの職業データ
async function createUserJobs() {
  for (const data of userJobData) {
    await prisma.job.create({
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

// ジムの運営者（スタッフ）データ　※userIdは固定値
async function createGymStaffs() {
  for (const data of allGymIdData) {
    await prisma.staff.create({
      data: {
        gymId: data,
        userId: 'uej8mWsr5v',
      },
    })
  }
}

// ジムプログラムデータ　※programIdは固定値
async function createGymPrograms() {
  for (const data of allGymIdData) {
    await prisma.gymProgram.create({
      data: {
        gymId: data,
        programId: 'fitness',
      },
    })
  }
}

// [Tips] ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createMasterPrefectures()
  // await createMasterCities()
  // await createMasterJobs()
  // await createMasterCategories()
  // await createUsers()
  // await createUserJobs()
  // await createActiveAreas()
  // await createGymStaffs()
  // await createGymPrograms()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
