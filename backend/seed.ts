const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { login: 'admin' }, // если в схеме email, поменяйте на email: 'admin@mail.com'
    update: {},
    create: {
      login: 'admin',
      password: passwordHash,
    },
  });

  console.log('Админ успешно создан/обновлен:', admin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });