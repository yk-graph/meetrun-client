import { PrismaClient } from '@prisma/client'

import prefectureData from '../data/prefecture.json'
import cityData from '../data/city.json'
import gymData from '../data/gym.json'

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

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createMasterPrefectures()
  // await createMasterCities()
  await createGyms()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
