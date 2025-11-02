import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface RouteParams {
   params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteParams) {
   try {
      const { id: commentId } = await context.params;
      const body = await request.json();
      const { emoji, userId } = body;

      if (!emoji || !userId) {
         return NextResponse.json({ error: 'Missing emoji or userId' }, { status: 400 });
      }

      // Check if reaction already exists
      const existing = await prisma.commentReaction.findUnique({
         where: {
            commentId_userId_emoji: {
               commentId,
               userId,
               emoji,
            },
         },
      });

      if (existing) {
         return NextResponse.json({ error: 'Reaction already exists' }, { status: 400 });
      }

      const reaction = await prisma.commentReaction.create({
         data: {
            commentId,
            userId,
            emoji,
         },
      });

      return NextResponse.json(reaction, { status: 201 });
   } catch (error) {
      console.error('Error adding reaction:', error);
      return NextResponse.json({ error: 'Failed to add reaction' }, { status: 500 });
   }
}

export async function DELETE(request: NextRequest, context: RouteParams) {
   try {
      const { id: commentId } = await context.params;
      const body = await request.json();
      const { emoji, userId } = body;

      if (!emoji || !userId) {
         return NextResponse.json({ error: 'Missing emoji or userId' }, { status: 400 });
      }

      await prisma.commentReaction.delete({
         where: {
            commentId_userId_emoji: {
               commentId,
               userId,
               emoji,
            },
         },
      });

      return NextResponse.json({ message: 'Reaction removed successfully' });
   } catch (error) {
      console.error('Error removing reaction:', error);
      return NextResponse.json({ error: 'Failed to remove reaction' }, { status: 500 });
   }
}
