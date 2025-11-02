import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
   console.log('🌱 Starting database seed...');

   // Clear existing data (in reverse order of dependencies)
   console.log('Clearing existing data...');
   await prisma.commentReaction.deleteMany();
   await prisma.comment.deleteMany();
   await prisma.fileAttachment.deleteMany();
   await prisma.notification.deleteMany();
   await prisma.issueLabel.deleteMany();
   await prisma.issue.deleteMany();
   await prisma.cycle.deleteMany();
   await prisma.project.deleteMany();
   await prisma.teamMember.deleteMany();
   await prisma.label.deleteMany();
   await prisma.status.deleteMany();
   await prisma.priority.deleteMany();
   await prisma.team.deleteMany();
   await prisma.user.deleteMany();

   // 1. Create Users
   console.log('Creating users...');
   const users = await Promise.all([
      prisma.user.create({
         data: {
            id: 'ln',
            name: 'leonel.ngoya',
            email: 'leonelngoya@gmail.com',
            avatarUrl: 'https://api.dicebear.com/9.x/glass/svg?seed=ln',
            status: 'online',
            role: 'Admin',
            joinedDate: new Date('2022-01-01'),
         },
      }),
      prisma.user.create({
         data: {
            id: 'sophia',
            name: 'sophia.reed',
            email: 'sophiareed@gmail.com',
            avatarUrl: 'https://api.dicebear.com/9.x/glass/svg?seed=sophiareed',
            status: 'offline',
            role: 'Admin',
            joinedDate: new Date('2023-06-04'),
         },
      }),
      prisma.user.create({
         data: {
            id: 'mason',
            name: 'mason.carter',
            email: 'masoncarter@gmail.com',
            avatarUrl: 'https://api.dicebear.com/9.x/glass/svg?seed=mason',
            status: 'away',
            role: 'Member',
            joinedDate: new Date('2023-11-01'),
         },
      }),
      prisma.user.create({
         data: {
            id: 'emma',
            name: 'emma.wilson',
            email: 'emmawilson@gmail.com',
            avatarUrl: 'https://api.dicebear.com/9.x/glass/svg?seed=emmawilson',
            status: 'online',
            role: 'Member',
            joinedDate: new Date('2024-02-15'),
         },
      }),
      prisma.user.create({
         data: {
            id: 'liam',
            name: 'liam.anderson',
            email: 'liamanderson@gmail.com',
            avatarUrl: 'https://api.dicebear.com/9.x/glass/svg?seed=liamanderson',
            status: 'offline',
            role: 'Member',
            joinedDate: new Date('2024-03-20'),
         },
      }),
   ]);
   console.log(`✓ Created ${users.length} users`);

   // 2. Create Statuses
   console.log('Creating statuses...');
   const statuses = await Promise.all([
      prisma.status.create({
         data: {
            id: 'backlog',
            name: 'Backlog',
            color: '#94a3b8',
            icon: 'CircleDashed',
            type: 'backlog',
            order: 0,
         },
      }),
      prisma.status.create({
         data: {
            id: 'todo',
            name: 'To-Do',
            color: '#64748b',
            icon: 'Circle',
            type: 'unstarted',
            order: 1,
         },
      }),
      prisma.status.create({
         data: {
            id: 'in-progress',
            name: 'In Progress',
            color: '#f59e0b',
            icon: 'CircleHalf',
            type: 'started',
            order: 2,
         },
      }),
      prisma.status.create({
         data: {
            id: 'technical-review',
            name: 'Technical Review',
            color: '#8b5cf6',
            icon: 'CircleDot',
            type: 'started',
            order: 3,
         },
      }),
      prisma.status.create({
         data: {
            id: 'completed',
            name: 'Completed',
            color: '#10b981',
            icon: 'CircleCheck',
            type: 'completed',
            order: 4,
         },
      }),
      prisma.status.create({
         data: {
            id: 'paused',
            name: 'Paused',
            color: '#6b7280',
            icon: 'CirclePause',
            type: 'paused',
            order: 5,
         },
      }),
   ]);
   console.log(`✓ Created ${statuses.length} statuses`);

   // 3. Create Priorities
   console.log('Creating priorities...');
   const priorities = await Promise.all([
      prisma.priority.create({
         data: {
            id: 'no-priority',
            name: 'No Priority',
            value: 0,
            icon: 'Minus',
         },
      }),
      prisma.priority.create({
         data: {
            id: 'urgent',
            name: 'Urgent',
            value: 4,
            icon: 'AlertCircle',
         },
      }),
      prisma.priority.create({
         data: {
            id: 'high',
            name: 'High',
            value: 3,
            icon: 'SignalHigh',
         },
      }),
      prisma.priority.create({
         data: {
            id: 'medium',
            name: 'Medium',
            value: 2,
            icon: 'SignalMedium',
         },
      }),
      prisma.priority.create({
         data: {
            id: 'low',
            name: 'Low',
            value: 1,
            icon: 'SignalLow',
         },
      }),
   ]);
   console.log(`✓ Created ${priorities.length} priorities`);

   // 4. Create Labels
   console.log('Creating labels...');
   const labels = await Promise.all([
      prisma.label.create({
         data: {
            id: 'ui-enhancement',
            name: 'UI Enhancement',
            color: '#3b82f6',
            description: 'Improvements to user interface',
         },
      }),
      prisma.label.create({
         data: {
            id: 'bug',
            name: 'Bug',
            color: '#ef4444',
            description: 'Something isn\'t working',
         },
      }),
      prisma.label.create({
         data: {
            id: 'feature',
            name: 'Feature',
            color: '#8b5cf6',
            description: 'New feature request',
         },
      }),
      prisma.label.create({
         data: {
            id: 'documentation',
            name: 'Documentation',
            color: '#06b6d4',
            description: 'Documentation improvements',
         },
      }),
      prisma.label.create({
         data: {
            id: 'performance',
            name: 'Performance',
            color: '#f59e0b',
            description: 'Performance optimization',
         },
      }),
   ]);
   console.log(`✓ Created ${labels.length} labels`);

   // 5. Create Teams
   console.log('Creating teams...');
   const teams = await Promise.all([
      prisma.team.create({
         data: {
            id: 'CORE',
            name: 'Core',
            icon: 'Hexagon',
            color: '#3b82f6',
         },
      }),
      prisma.team.create({
         data: {
            id: 'DESIGN',
            name: 'Design',
            icon: 'Palette',
            color: '#ec4899',
         },
      }),
      prisma.team.create({
         data: {
            id: 'WEB',
            name: 'Web',
            icon: 'Globe',
            color: '#10b981',
         },
      }),
   ]);
   console.log(`✓ Created ${teams.length} teams`);

   // 6. Create Team Members
   console.log('Creating team members...');
   await prisma.teamMember.createMany({
      data: [
         { userId: 'ln', teamId: 'CORE', joined: true },
         { userId: 'ln', teamId: 'DESIGN', joined: true },
         { userId: 'ln', teamId: 'WEB', joined: true },
         { userId: 'sophia', teamId: 'CORE', joined: true },
         { userId: 'mason', teamId: 'CORE', joined: true },
         { userId: 'mason', teamId: 'DESIGN', joined: true },
         { userId: 'emma', teamId: 'WEB', joined: true },
         { userId: 'liam', teamId: 'WEB', joined: true },
      ],
   });
   console.log('✓ Created team members');

   // 7. Create Projects
   console.log('Creating projects...');
   const projects = await Promise.all([
      prisma.project.create({
         data: {
            id: 'project-1',
            name: 'Design System Overhaul',
            icon: 'Layers',
            percentComplete: 75,
            startDate: new Date('2025-01-15'),
            health: 'on-track',
            statusId: 'in-progress',
            leadId: 'ln',
            teamId: 'CORE',
            priorityId: 'high',
         },
      }),
      prisma.project.create({
         data: {
            id: 'project-2',
            name: 'Mobile App Launch',
            icon: 'Smartphone',
            percentComplete: 45,
            startDate: new Date('2025-02-01'),
            health: 'at-risk',
            statusId: 'in-progress',
            leadId: 'sophia',
            teamId: 'WEB',
            priorityId: 'urgent',
         },
      }),
   ]);
   console.log(`✓ Created ${projects.length} projects`);

   // 8. Create Cycles
   console.log('Creating cycles...');
   const cycles = await Promise.all([
      prisma.cycle.create({
         data: {
            id: 'cycle-1',
            number: 42,
            name: 'Sprint 42',
            startDate: new Date('2025-03-01'),
            endDate: new Date('2025-03-15'),
            progress: 60,
            teamId: 'CORE',
         },
      }),
      prisma.cycle.create({
         data: {
            id: 'cycle-2',
            number: 43,
            name: 'Sprint 43',
            startDate: new Date('2025-03-16'),
            endDate: new Date('2025-03-30'),
            progress: 0,
            teamId: 'CORE',
         },
      }),
   ]);
   console.log(`✓ Created ${cycles.length} cycles`);

   // 9. Create Issues
   console.log('Creating issues...');
   const issues = [];
   for (let i = 1; i <= 10; i++) {
      const issue = await prisma.issue.create({
         data: {
            id: `issue-${i}`,
            identifier: `LNUI-${100 + i}`,
            title: `Issue ${i}: Sample task`,
            description: '## Description\n\nThis is a sample issue for testing purposes.',
            rank: `a${i}`,
            statusId: ['backlog', 'todo', 'in-progress', 'completed'][i % 4],
            priorityId: ['no-priority', 'low', 'medium', 'high', 'urgent'][i % 5],
            assigneeId: users[i % users.length].id,
            projectId: i % 2 === 0 ? 'project-1' : null,
            cycleId: i % 3 === 0 ? 'cycle-1' : null,
         },
      });
      issues.push(issue);

      // Add labels to some issues
      if (i % 2 === 0) {
         await prisma.issueLabel.create({
            data: {
               issueId: issue.id,
               labelId: labels[i % labels.length].id,
            },
         });
      }
   }
   console.log(`✓ Created ${issues.length} issues`);

   console.log('✅ Database seeded successfully!');
}

main()
   .then(async () => {
      await prisma.$disconnect();
   })
   .catch(async (e) => {
      console.error('Error seeding database:', e);
      await prisma.$disconnect();
      process.exit(1);
   });
