import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import prisma from '@/lib/prisma';

// GET /api/issues - Get all issues with optional filtering
export async function GET(request: NextRequest) {
   try {
      const searchParams = request.nextUrl.searchParams;

      // Build filter object
      const where: Prisma.IssueWhereInput = {};

      const statusId = searchParams.get('statusId');
      if (statusId) where.statusId = statusId;

      const priorityId = searchParams.get('priorityId');
      if (priorityId) where.priorityId = priorityId;

      const assigneeId = searchParams.get('assigneeId');
      if (assigneeId) where.assigneeId = assigneeId;

      const projectId = searchParams.get('projectId');
      if (projectId) where.projectId = projectId;

      const cycleId = searchParams.get('cycleId');
      if (cycleId) where.cycleId = cycleId;

      const search = searchParams.get('search');
      if (search) {
         where.OR = [
            { title: { contains: search } },
            { identifier: { contains: search } },
         ];
      }

      const issues = await prisma.issue.findMany({
         where,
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
         orderBy: {
            rank: 'asc',
         },
      });

      // Transform the data to match the frontend interface
      const transformedIssues = issues.map((issue) => ({
         ...issue,
         labels: issue.labels.map((il) => il.label),
      }));

      return NextResponse.json(transformedIssues);
   } catch (error) {
      console.error('Error fetching issues:', error);
      return NextResponse.json({ error: 'Failed to fetch issues' }, { status: 500 });
   }
}

// POST /api/issues - Create a new issue
export async function POST(request: NextRequest) {
   try {
      const body = await request.json();
      console.log('Received issue creation request:', body);
      const { title, description, statusId, priorityId, assigneeId, projectId, cycleId, rank, labelIds } = body;

      // Validate required fields
      if (!title || !statusId || !priorityId) {
         console.error('Validation failed - missing fields:', { title, statusId, priorityId });
         return NextResponse.json(
            { error: 'Missing required fields: title, statusId, priorityId' },
            { status: 400 }
         );
      }

      // Generate identifier (you may want to implement a more sophisticated identifier generator)
      const count = await prisma.issue.count();
      const identifier = `LNUI-${(count + 101).toString()}`;
      console.log('Generated identifier:', identifier);

      // Create the issue
      console.log('Creating issue with data:', {
         identifier,
         title,
         description,
         rank: rank || 'a0',
         statusId,
         priorityId,
         assigneeId: assigneeId || null,
         projectId: projectId || null,
         cycleId: cycleId || null,
      });

      const issue = await prisma.issue.create({
         data: {
            identifier,
            title,
            description,
            rank: rank || 'a0',
            statusId,
            priorityId,
            assigneeId: assigneeId || null,
            projectId: projectId || null,
            cycleId: cycleId || null,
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
         },
      });

      console.log('Issue created successfully:', issue.id);

      // Add labels if provided
      if (labelIds && labelIds.length > 0) {
         console.log('Adding labels:', labelIds);
         await prisma.issueLabel.createMany({
            data: labelIds.map((labelId: string) => ({
               issueId: issue.id,
               labelId,
            })),
         });
      }

      // Fetch the issue again with all relations
      const createdIssue = await prisma.issue.findUnique({
         where: { id: issue.id },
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
         },
      });

      console.log('Returning created issue:', createdIssue?.id);

      return NextResponse.json(
         {
            ...createdIssue,
            labels: createdIssue?.labels.map((il) => il.label) || [],
         },
         { status: 201 }
      );
   } catch (error) {
      console.error('Error creating issue:', error);
      
      // Provide more specific error message for common issues
      let errorMessage = 'Failed to create issue';
      if (error instanceof Error) {
         if (error.message.includes('Foreign key constraint')) {
            errorMessage = 'Invalid status, priority, or assignee ID';
         } else if (error.message.includes('Unique constraint')) {
            errorMessage = 'Issue identifier already exists';
         } else {
            errorMessage = error.message;
         }
      }
      
      return NextResponse.json({ 
         error: errorMessage
      }, { status: 500 });
   }
}
