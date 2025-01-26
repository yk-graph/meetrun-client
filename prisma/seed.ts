import { prisma } from '../src/lib/prisma'
import gymData from '../src/data/gym.json'

// Tips: ダミーデータをインサートする際は、動かしたい関数をmain関数内で実行する -> $ npx prisma db seed コマンドを実行することで main関数が実行される
async function main() {
  const gymIds = gymData.map((gym) => gym.id)

  for (const gymId of gymIds) {
    await prisma.staff.create({
      data: {
        gymId,
        userId: 'VltDVLlGCV',
      },
    })
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
