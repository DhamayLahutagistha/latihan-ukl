// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const siswaPassword = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: adminPassword,
      fullName: 'Admin Sekolah',
      role: 'admin'
    }
  });

  await prisma.user.upsert({
    where: { username: 'siswa01' },
    update: {},
    create: {
      username: 'siswa01',
      password: siswaPassword,
      fullName: 'Budi Santoso',
      role: 'siswa',
      kelas: 'XI-RPL1'
    }
  });

  console.log('Seed selesai.');
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
