import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'

const prisma = new PrismaClient()

// 1. Users 2. ActiveAreas 3. Stories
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

// 4. Gyms 5. Staffs 6. Stations 7. Recommends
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

// 8. Programs 9. Notes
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

// 10. Contents
async function fetchContentsData() {
  try {
    const data = await prisma.content.findMany()
    fs.writeFileSync('./prisma/data/content.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchContentsData >>>', error)
  }
}

// 11. Entries
async function fetchEntriesData() {
  try {
    const data = await prisma.entry.findMany()
    fs.writeFileSync('./prisma/data/entry.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchEntriesData >>>', error)
  }
}

// 12. Mathes
async function fetchMatchesData() {
  try {
    const data = await prisma.match.findMany()
    fs.writeFileSync('./prisma/data/match.json', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error In fetchMatchesData >>>', error)
  }
}

async function main() {
  await fetchUsersData()
  await fetchGymsData()
  await fetchProgramsData()
  await fetchContentsData()
  await fetchEntriesData()
  await fetchMatchesData()
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
