import { PrismaClient } from '@prisma/client'

import prefectureData from './masterData/prefectureData'
import cityData from './masterData/cityData'
import jobData from './masterData/jobData'
import categoryData from './masterData/categoryData'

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
  for (const data of jobData) {
    await prisma.masterJob.create({
      data,
    })
  }
}

// カテゴリーマスタデータ
// async function createMasterCategories() {
//   for (const data of categoryData) {
//     await prisma.masterCategory.create({
//       data: {
//         id: data.id,
//         label: data.label,
//         type: data.type as 'GENRE' | 'SPORTS' | 'BUSINESS',
//       },
//     })
//   }
// }

// [Tips] ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createMasterPrefectures()
  // await createMasterCities()
  // await createMasterJobs()
  // await createMasterCategories()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
