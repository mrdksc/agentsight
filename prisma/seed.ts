import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create the pathology QA 2025 challenge
  const challenge = await prisma.challenge.upsert({
    where: { slug: 'pathology-qa-2025' },
    update: {},
    create: {
      slug: 'pathology-qa-2025',
      title: 'Pathology QA 2025',
      status: 'Open',
      startAt: new Date('2025-01-01'),
      endAt: new Date('2025-12-31'),
      prize: '$10,000',
    },
  });

  console.log('Created challenge:', challenge);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
