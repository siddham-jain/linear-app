import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
   try {
      const teams = await prisma.team.findMany({
         include: {
            members: {
               include: {
                  user: true,
               },
            },
            projects: {
               include: {
                  status: true,
                  priority: true,
               },
            },
         },
      });

      return NextResponse.json(teams);
   } catch (error) {
      console.error('Error fetching teams:', error);
      return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 });
   }
}

export async function POST(request: NextRequest) {
   try {
      const body = await request.json();
      const { name, icon, color } = body;

      if (!name) {
         return NextResponse.json({ error: 'Name is required' }, { status: 400 });
      }

      const team = await prisma.team.create({
         data: {
            name,
            icon: icon || 'Users',
            color: color || '#3b82f6',
         },
         include: {
            members: {
               include: {
                  user: true,
               },
            },
            projects: true,
         },
      });

      return NextResponse.json(team, { status: 201 });
   } catch (error) {
      console.error('Error creating team:', error);
      return NextResponse.json({ error: 'Failed to create team' }, { status: 500 });
   }
}
