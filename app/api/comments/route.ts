import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
   try {
      const searchParams = request.nextUrl.searchParams;
      const issueId = searchParams.get('issueId');

      const where = issueId ? { issueId } : {};

      const comments = await prisma.comment.findMany({
         where,
         include: {
            author: true,
            reactions: true,
            replies: {
               include: {
                  author: true,
                  reactions: true,
               },
            },
         },
         orderBy: {
            createdAt: 'asc',
         },
      });

      return NextResponse.json(comments);
   } catch (error) {
      console.error('Error fetching comments:', error);
      return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
   }
}

export async function POST(request: NextRequest) {
   try {
      const body = await request.json();
      const { issueId, authorId, content, parentId } = body;

      if (!issueId || !authorId || !content) {
         return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

      const comment = await prisma.comment.create({
         data: {
            issueId,
            authorId,
            content,
            parentId: parentId || null,
         },
         include: {
            author: true,
            reactions: true,
         },
      });

      return NextResponse.json(comment, { status: 201 });
   } catch (error) {
      console.error('Error creating comment:', error);
      return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 });
   }
}
