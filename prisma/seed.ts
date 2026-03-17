import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash("Admin123!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@apex.com" },
    update: {},
    create: {
      email: "admin@apex.com",
      name: "APEX Admin",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Create test user
  const userPassword = await bcrypt.hash("User1234!", 12);
  const user = await prisma.user.upsert({
    where: { email: "athlete@apex.com" },
    update: {},
    create: {
      email: "athlete@apex.com",
      name: "Demo Athlete",
      password: userPassword,
      role: "USER",
      heightCm: 180,
      weightKg: 82,
      fitnessGoal: "Build muscle and increase strength",
    },
  });

  // Seed workouts
  const workouts = [
    {
      name: "Barbell Bench Press",
      description: "The king of chest exercises. Lie on a flat bench, grip the barbell slightly wider than shoulder-width, lower to your chest, and press upward explosively. Focus on controlled negatives and full range of motion for maximum hypertrophy.",
      muscleGroup: "CHEST" as const,
      difficulty: "INTERMEDIATE" as const,
      duration: 30,
      calories: 250,
      isPremium: false,
    },
    {
      name: "Deadlift",
      description: "The ultimate compound movement for raw strength. Stand with feet hip-width apart, grip the barbell, engage your core, drive through your heels, and lock out at the top. Keep your back neutral throughout the entire lift.",
      muscleGroup: "BACK" as const,
      difficulty: "ADVANCED" as const,
      duration: 35,
      calories: 350,
      isPremium: false,
    },
    {
      name: "Barbell Back Squat",
      description: "The foundation of leg training. Position the barbell on your upper traps, stand with feet shoulder-width apart, break at the hips and knees simultaneously, descend until thighs are parallel, then drive up powerfully.",
      muscleGroup: "LEGS" as const,
      difficulty: "INTERMEDIATE" as const,
      duration: 35,
      calories: 320,
      isPremium: false,
    },
    {
      name: "Pull-Ups",
      description: "Master your bodyweight with this elite back builder. Hang from a bar with overhand grip, pull yourself up until your chin clears the bar, then lower with control. Add weight via a belt for progressive overload.",
      muscleGroup: "BACK" as const,
      difficulty: "INTERMEDIATE" as const,
      duration: 20,
      calories: 180,
      isPremium: false,
    },
    {
      name: "Overhead Press",
      description: "Build powerful shoulders with strict overhead pressing. Stand tall, grip the barbell at shoulder width, press vertically overhead until arms are locked out, lower with control. Keep your core braced throughout.",
      muscleGroup: "SHOULDERS" as const,
      difficulty: "INTERMEDIATE" as const,
      duration: 25,
      calories: 200,
      isPremium: false,
    },
    {
      name: "HIIT Sprint Protocol",
      description: "Maximum cardiovascular output in minimum time. Alternate between 30-second all-out sprints and 90-second recovery walks. This protocol torches calories and dramatically improves VO2 max.",
      muscleGroup: "CARDIO" as const,
      difficulty: "ADVANCED" as const,
      duration: 25,
      calories: 450,
      isPremium: false,
    },
    {
      name: "Plank Variations Circuit",
      description: "Forge an unbreakable core with this progression circuit. Standard plank, side planks, plank shoulder taps, and plank walkouts. Hold each for 30-60 seconds with minimal rest between variations.",
      muscleGroup: "CORE" as const,
      difficulty: "BEGINNER" as const,
      duration: 15,
      calories: 120,
      isPremium: false,
    },
    {
      name: "Bicep Curl Complex",
      description: "Comprehensive arm builder combining barbell curls, hammer curls, and concentration curls. Follow strict form with controlled eccentrics to maximize bicep time under tension.",
      muscleGroup: "ARMS" as const,
      difficulty: "BEGINNER" as const,
      duration: 20,
      calories: 150,
      isPremium: false,
    },
    {
      name: "Hip Thrust Power Program",
      description: "Build explosive glute strength and power. Set up with your upper back against a bench, drive through your heels, squeeze at the top. This premium program includes progressive overload protocols.",
      muscleGroup: "GLUTES" as const,
      difficulty: "INTERMEDIATE" as const,
      duration: 30,
      calories: 280,
      isPremium: true,
    },
    {
      name: "Elite Full Body Burn",
      description: "Premium total body workout combining compound lifts with strategic supersets. Designed for advanced athletes seeking maximum efficiency. Includes warm-up protocol and cool-down stretching sequence.",
      muscleGroup: "FULL_BODY" as const,
      difficulty: "ELITE" as const,
      duration: 60,
      calories: 600,
      isPremium: true,
    },
    {
      name: "Incline Dumbbell Press",
      description: "Target the upper chest with precision. Set the bench to 30-45 degrees, press dumbbells from shoulder level to full extension. Control the descent for 3 seconds to maximize muscle fiber recruitment.",
      muscleGroup: "CHEST" as const,
      difficulty: "BEGINNER" as const,
      duration: 25,
      calories: 200,
      isPremium: false,
    },
    {
      name: "Romanian Deadlift",
      description: "Premier posterior chain developer. Hold the barbell with an overhand grip, hinge at the hips while keeping legs nearly straight, lower until you feel a deep hamstring stretch, then return to standing.",
      muscleGroup: "LEGS" as const,
      difficulty: "ADVANCED" as const,
      duration: 25,
      calories: 280,
      isPremium: true,
    },
  ];

  // Clear existing seed data
  await prisma.userWorkoutLog.deleteMany({});
  await prisma.workout.deleteMany({});

  for (const workout of workouts) {
    await prisma.workout.create({ data: workout });
  }

  // Seed some workout logs for the demo user
  const createdWorkouts = await prisma.workout.findMany({ take: 5 });
  const now = new Date();

  for (let i = 0; i < 8; i++) {
    const workout = createdWorkouts[i % createdWorkouts.length];
    const date = new Date(now);
    date.setDate(date.getDate() - i * 2);

    await prisma.userWorkoutLog.create({
      data: {
        userId: user.id,
        workoutId: workout.id,
        date,
        duration: 25 + Math.floor(Math.random() * 35),
        setsData: Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => ({
          reps: 8 + Math.floor(Math.random() * 8),
          weight: 50 + Math.floor(Math.random() * 100),
        })),
        notes: i === 0 ? "Felt great today, PR on bench!" : undefined,
      },
    });
  }

  console.log("Seeded:");
  console.log(`  Admin: ${admin.email}`);
  console.log(`  User: ${user.email}`);
  console.log(`  Workouts: ${workouts.length}`);
  console.log(`  Logs: 8`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
