import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const now = new Date();

    // Start of current week (Monday)
    const dayOfWeek = now.getDay();
    const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - diffToMonday);
    weekStart.setHours(0, 0, 0, 0);

    // Start of current month
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    // Run all queries in parallel for performance
    const [weekLogs, monthLogs, recentLogs, totalWorkouts] = await Promise.all([
      prisma.userWorkoutLog.findMany({
        where: { userId, date: { gte: weekStart } },
        select: { duration: true, setsData: true },
      }),
      prisma.userWorkoutLog.findMany({
        where: { userId, date: { gte: monthStart } },
        select: { duration: true, setsData: true },
      }),
      prisma.userWorkoutLog.findMany({
        where: { userId },
        take: 5,
        orderBy: { date: "desc" },
        include: {
          workout: { select: { name: true, muscleGroup: true, imageUrl: true } },
        },
      }),
      prisma.userWorkoutLog.count({ where: { userId } }),
    ]);

    const sumStats = (logs: { duration: number; setsData: any }[]) => {
      let totalDuration = 0;
      let totalReps = 0;
      let totalSets = 0;

      for (const log of logs) {
        totalDuration += log.duration;
        const sets = Array.isArray(log.setsData) ? log.setsData : [];
        totalSets += sets.length;
        for (const set of sets) {
          if (typeof set === "object" && set !== null && "reps" in set) {
            totalReps += Number(set.reps) || 0;
          }
        }
      }

      return { totalDuration, totalReps, totalSets, workoutCount: logs.length };
    };

    return NextResponse.json({
      week: sumStats(weekLogs),
      month: sumStats(monthLogs),
      recentActivity: recentLogs,
      totalWorkouts,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
