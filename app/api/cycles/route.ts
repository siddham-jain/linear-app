import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
   try {
      const cycles = await prisma.cycle.findMany({
         include: {
            team: true,
            issues: {
               include: {
                  status: true,
               },
            },
         },
         orderBy: {
            startDate: 'desc',
         },
      });

      return NextResponse.json(cycles);
   } catch (error) {
      console.error('Error fetching cycles:', error);
      return NextResponse.json({ error: 'Failed to fetch cycles' }, { status: 500 });
   }
}

export async function POST(request: NextRequest) {
   try {
      const body = await request.json();
      const { name, number, teamId, startDate, endDate, progress } = body;

      if (!name || !teamId || !startDate || !endDate) {
         return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

      const cycle = await prisma.cycle.create({
         data: {
            name,
            number: number || 1,
            teamId,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            progress: progress || 0,
         },
         include: {
            team: true,
         },
      });

      return NextResponse.json(cycle, { status: 201 });
   } catch (error) {
      console.error('Error creating cycle:', error);
      return NextResponse.json({ error: 'Failed to create cycle' }, { status: 500 });
   }
}
