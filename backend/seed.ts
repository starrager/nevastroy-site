import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('ваш_пароль', 10);
  await prisma.admin.upsert({
    where: { login: 'admin' }, // или email, как у вас в схеме
    update: {},
    create: {
      login: 'admin',
      password: passwordHash,
    },
  });
  console.log('Админ создан!');
}

main().finally(() => prisma.$disconnect());