import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface RouteParams {
   params: Promise<{ id: string }>;
}

// GET /api/issues/[id] - Get a single issue
export async function GET(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;

      const issue = await prisma.issue.findUnique({
         where: { id },
         include: {
            status: true,
            priority: true,
            assignee: true,
            project: {
               include: {
                  status: true,
                  priority: true,
               },
            },
            labels: {
               include: {
                  label: true,
               },
            },
            attachments: true,
            comments: {
               include: {
                  author: true,
                  reactions: true,
               },
               orderBy: {
                  createdAt: 'asc',
               },
            },
         },
      });

      if (!issue) {
         return NextResponse.json({ error: 'Issue not found' }, { status: 404 });
      }

      // Transform the data
      const transformedIssue = {
         ...issue,
         labels: issue.labels.map((il) => il.label),
      };

      return NextResponse.json(transformedIssue);
   } catch (error) {
      console.error('Error fetching issue:', error);
      return NextResponse.json({ error: 'Failed to fetch issue' }, { status: 500 });
   }
}

// PATCH /api/issues/[id] - Update an issue
export async function PATCH(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;
      const body = await request.json();

      const { title, description, statusId, priorityId, assigneeId, projectId, cycleId, rank, dueDate, labelIds, attachments } =
         body;

      // Check if issue exists
      const existingIssue = await prisma.issue.findUnique({
         where: { id },
      });

      if (!existingIssue) {
         return NextResponse.json({ error: 'Issue not found' }, { status: 404 });
      }

      // Update the issue
      await prisma.issue.update({
         where: { id },
         data: {
            ...(title !== undefined && { title }),
            ...(description !== undefined && { description }),
            ...(statusId !== undefined && { statusId }),
            ...(priorityId !== undefined && { priorityId }),
            ...(assigneeId !== undefined && { assigneeId }),
            ...(projectId !== undefined && { projectId }),
            ...(cycleId !== undefined && { cycleId }),
            ...(rank !== undefined && { rank }),
            ...(dueDate !== undefined && { dueDate: dueDate ? new Date(dueDate) : null }),
         },
         include: {
            status: true,
            priority: true,
            assignee: true,
            project: {
               include: {
                  status: true,
                  priority: true,
               },
            },
            labels: {
               include: {
                  label: true,
               },
            },
            attachments: true,
         },
      });

      // Update labels if provided
      if (labelIds !== undefined) {
         // Delete existing labels
         await prisma.issueLabel.deleteMany({
            where: { issueId: id },
         });

         // Add new labels
         if (labelIds.length > 0) {
            await prisma.issueLabel.createMany({
               data: labelIds.map((labelId: string) => ({
                  issueId: id,
                  labelId,
               })),
            });
         }
      }

      // Update attachments if provided
      if (attachments !== undefined) {
         // Delete existing attachments
         await prisma.fileAttachment.deleteMany({
            where: { issueId: id },
         });

         // Add new attachments
         if (attachments.length > 0) {
            await prisma.fileAttachment.createMany({
               data: attachments.map((attachment: { name: string; size: number; type: string; url: string; preview?: string }) => ({
                  issueId: id,
                  name: attachment.name,
                  size: attachment.size,
                  type: attachment.type,
                  url: attachment.url,
                  preview: attachment.preview,
               })),
            });
         }
      }

      // Fetch the updated issue with all relations
      const finalIssue = await prisma.issue.findUnique({
         where: { id },
         include: {
            status: true,
            priority: true,
            assignee: true,
            project: {
               include: {
                  status: true,
                  priority: true,
               },
            },
            labels: {
               include: {
                  label: true,
               },
            },
            attachments: true,
         },
      });

      return NextResponse.json({
         ...finalIssue,
         labels: finalIssue?.labels.map((il) => il.label) || [],
      });
   } catch (error) {
      console.error('Error updating issue:', error);
      return NextResponse.json({ error: 'Failed to update issue' }, { status: 500 });
   }
}

// DELETE /api/issues/[id] - Delete an issue
export async function DELETE(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;

      // Check if issue exists
      const existingIssue = await prisma.issue.findUnique({
         where: { id },
      });

      if (!existingIssue) {
         return NextResponse.json({ error: 'Issue not found' }, { status: 404 });
      }

      // Delete the issue (cascade deletes will handle related records)
      await prisma.issue.delete({
         where: { id },
      });

      return NextResponse.json({ message: 'Issue deleted successfully' });
   } catch (error) {
      console.error('Error deleting issue:', error);
      return NextResponse.json({ error: 'Failed to delete issue' }, { status: 500 });
   }
}
