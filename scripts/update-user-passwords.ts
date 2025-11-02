import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
   // Hash the default password
   const defaultPassword = 'password123';
   const hashedPassword = await bcrypt.hash(defaultPassword, 10);

   // Get all users without passwords
   const usersWithoutPasswords = await prisma.user.findMany({
      where: {
         password: null,
      },
   });

   console.log(`Found ${usersWithoutPasswords.length} users without passwords`);

   // Update each user with the default hashed password
   for (const user of usersWithoutPasswords) {
      await prisma.user.update({
         where: { id: user.id },
         data: { password: hashedPassword },
      });
      console.log(`Updated password for user: ${user.email}`);
   }

   console.log('All users updated successfully!');
}

main()
   .catch((e) => {
      console.error(e);
      process.exit(1);
   })
   .finally(async () => {
      await prisma.$disconnect();
   });
