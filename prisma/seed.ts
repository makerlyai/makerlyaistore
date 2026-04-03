import { PrismaClient } from '@prisma/client'
import { PRODUCTS } from '../src/lib/data'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database with products from lib/data.ts...')
  
  // Clear existing products to prevent duplicates on re-seed
  await prisma.product.deleteMany()

  // Insert all products
  let count = 0
  for (const p of PRODUCTS) {
    await prisma.product.create({
      data: {
        id: p.id,
        name: p.name,
        price: p.price,
        category: p.category,
        image: p.image,
        spec: p.spec
      }
    })
    count++
  }

  console.log(`Successfully seeded ${count} products.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
