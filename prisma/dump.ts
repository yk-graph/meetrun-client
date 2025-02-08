import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'

const prisma = new PrismaClient()

// 1. Users 2. ActiveAreas
async function fetchUsersData() {
  try {
    const data = await prisma.user.findMany({
      include: {
        activeAreas: true,
      },
    })
    fs.writeFileSync('./prisma/data/user.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchUsersData >>>', error)
  }
}

// 3. Gyms 4. Staffs 5. Stations 6. Recommends
async function fetchGymsData() {
  try {
    const data = await prisma.gym.findMany({
      include: {
        staffs: true,
        stations: true,
        recommends: true,
      },
    })
    fs.writeFileSync('./prisma/data/gym.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchGymsData >>>', error)
  }
}

// 7. Programs 8. Notes
async function fetchProgramsData() {
  try {
    const data = await prisma.program.findMany({
      include: {
        notes: true,
      },
    })
    fs.writeFileSync('./prisma/data/program.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchProgramsData >>>', error)
  }
}

// 9. Contents
async function fetchContentsData() {
  try {
    const data = await prisma.content.findMany()
    fs.writeFileSync('./prisma/data/content.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchContentsData >>>', error)
  }
}

async function main() {
  // await fetchUsersData()
  // await fetchGymsData()
  // await fetchProgramsData()
  // await fetchContentsData()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
