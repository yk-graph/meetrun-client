import { PrismaClient } from '@prisma/client'

import userData from './data/usersData'
import prefectureData from './data/prefectureData'
import cityData from './data/cityData'
import masterJobData from './data/masterJobData'
import userJobData from './data/userJobData'
import activeAreaData from './data/activeAreaData'
import gymData from './data/gymData'
import gymMemberData from './data/gymMemberData'
import programData from './data/programData'
import programEntryData from './data/programEntryData'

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
    await prisma.masterPrefecture.create({
      data,
    })
  }
}

// 市区町村マスタデータ
async function createCities() {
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

// ジムの作成
async function createGyms() {
  for (const gym of gymData) {
    await prisma.gym.create({
      data: {
        ...gym,
        createdAt: new Date(gym.createdAt),
        updatedAt: new Date(gym.updatedAt),
      },
    })
  }
}

// ユーザーの活動エリアデータ
async function createGymMember() {
  for (const data of gymMemberData) {
    await prisma.gymMember.create({
      data,
    })
  }
}

// プログラムの作成
async function createPrograms() {
  for (const program of programData) {
    await prisma.program.create({
      data: {
        ...program,
        startDate: new Date(program.startDate),
        endDate: new Date(program.endDate),
        recruitLimitDate: new Date(program.recruitLimitDate),
        cancelLimitDate: new Date(program.cancelLimitDate),
        createdAt: new Date(program.createdAt),
        updatedAt: new Date(program.updatedAt),
      },
    })
  }
}

// プログラムの参加者データ
async function createProgramEntry() {
  for (const data of programEntryData) {
    await prisma.programEntry.create({
      data,
    })
  }
}

// [Tips] ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createUsers()
  // await createPrefectures()
  // await createCities()
  // await createMasterJobs()
  // await createUserJobs()
  // await createActiveAreas()
  // await createGyms()
  // await createGymMember()
  // await createPrograms()
  // await createProgramEntry()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
