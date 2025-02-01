import { Age, Gender, Job, PrismaClient, UserRole } from '@prisma/client'

import gymData from '../src/data/gym.json'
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

// ジム情報のデータ
async function createGyms() {
  for (const data of gymData) {
    await prisma.gym.create({
      data: {
        ...data,
        location: '',
        metaTitle: data.name,
        metaDescription: data.tagline,
      },
    })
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

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  // await createUsers()
  // await createGyms()
  // await createStaff()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
