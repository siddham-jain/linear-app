import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface RouteParams {
   params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;

      const project = await prisma.project.findUnique({
         where: { id },
         include: {
            status: true,
            priority: true,
            lead: true,
            team: true,
            issues: {
               include: {
                  status: true,
                  priority: true,
                  assignee: true,
               },
            },
         },
      });

      if (!project) {
         return NextResponse.json({ error: 'Project not found' }, { status: 404 });
      }

      return NextResponse.json(project);
   } catch (error) {
      console.error('Error fetching project:', error);
      return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 });
   }
}

export async function PATCH(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;
      const body = await request.json();

      const project = await prisma.project.update({
         where: { id },
         data: {
            ...(body.name && { name: body.name }),
            ...(body.icon && { icon: body.icon }),
            ...(body.statusId && { statusId: body.statusId }),
            ...(body.leadId && { leadId: body.leadId }),
            ...(body.priorityId && { priorityId: body.priorityId }),
            ...(body.startDate && { startDate: new Date(body.startDate) }),
            ...(body.health && { health: body.health }),
            ...(body.percentComplete !== undefined && { percentComplete: body.percentComplete }),
         },
         include: {
            status: true,
            priority: true,
            lead: true,
            team: true,
         },
      });

      return NextResponse.json(project);
   } catch (error) {
      console.error('Error updating project:', error);
      return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
   }
}

export async function DELETE(request: NextRequest, context: RouteParams) {
   try {
      const { id } = await context.params;

      await prisma.project.delete({
         where: { id },
      });

      return NextResponse.json({ message: 'Project deleted successfully' });
   } catch (error) {
      console.error('Error deleting project:', error);
      return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
   }
}
