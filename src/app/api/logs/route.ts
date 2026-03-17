import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { workoutLogSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = workoutLogSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { workoutId, date, duration, setsData, notes } = parsed.data;

    // Verify workout exists
    const workout = await prisma.workout.findUnique({
      where: { id: workoutId },
    });
    if (!workout) {
      return NextResponse.json(
        { error: "Workout not found" },
        { status: 404 }
      );
    }

    const log = await prisma.userWorkoutLog.create({
      data: {
        userId: session.user.id,
        workoutId,
        date: date ? new Date(date) : new Date(),
        duration,
        setsData,
        notes,
      },
      include: { workout: true },
    });

    return NextResponse.json(log, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = req.nextUrl.searchParams;
    const page = Number(searchParams.get("page") || 1);
    const limit = Math.min(Number(searchParams.get("limit") || 20), 50);

    const logs = await prisma.userWorkoutLog.findMany({
      where: { userId: session.user.id },
      include: { workout: { select: { name: true, muscleGroup: true, imageUrl: true } } },
      orderBy: { date: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    });

    return NextResponse.json({ logs });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
