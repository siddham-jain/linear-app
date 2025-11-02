import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface RouteParams {
   params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;
      const body = await request.json();

      const comment = await prisma.comment.update({
         where: { id },
         data: {
            content: body.content,
         },
         include: {
            author: true,
            reactions: true,
         },
      });

      return NextResponse.json(comment);
   } catch (error) {
      console.error('Error updating comment:', error);
      return NextResponse.json({ error: 'Failed to update comment' }, { status: 500 });
   }
}

export async function DELETE(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;

      await prisma.comment.delete({
         where: { id },
      });

      return NextResponse.json({ message: 'Comment deleted successfully' });
   } catch (error) {
      console.error('Error deleting comment:', error);
      return NextResponse.json({ error: 'Failed to delete comment' }, { status: 500 });
   }
}
