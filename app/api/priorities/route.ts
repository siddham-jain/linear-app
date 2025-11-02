import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
   try {
      const priorities = await prisma.priority.findMany({
         orderBy: {
            value: 'desc',
         },
      });

      return NextResponse.json(priorities);
   } catch (error) {
      console.error('Error fetching priorities:', error);
      return NextResponse.json({ error: 'Failed to fetch priorities' }, { status: 500 });
   }
}
