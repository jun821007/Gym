import { DEFAULT_BODY_GOALS } from "@/lib/body-goals";
import { normalizeDateKey } from "@/lib/datetime";
import { normalizeWorkoutCategory } from "@/lib/workout-categories";
import type {
  BodyGoals,
  DailyDietSettlement,
  DailyWorkoutSettlement,
  DietLog,
  FavoriteMeal,
  FavoriteWorkout,
  InbodyRecord,
  UserProfile,
  WeeklyGrade,
  WorkoutLog,
} from "@/lib/types";
import type { WaterLogEntry } from "@/lib/water-intake";

export type ProfileRow = {
  id: string;
  display_name: string | null;
  level: number;
  xp: number;
  xp_to_next: number;
  str: number;
  vit: number;
  agi: number;
  san: number;
  inbody_history: InbodyRecord[] | null;
  daily_calorie_goal: number | null;
  daily_protein_goal: number | null;
  daily_carbs_goal: number | null;
  daily_fat_goal: number | null;
  daily_water_goal_ml: number | null;
  daily_workout_volume_goal_kg: number | null;
  daily_sodium_goal_mg: number | null;
  daily_fiber_goal_g: number | null;
  target_weight_kg: number | null;
  target_body_fat_pct: number | null;
  target_muscle_kg: number | null;
  nutrition_goals_inbody_date: string | null;
};

export function rowToProfile(row: ProfileRow): UserProfile {
  const history = Array.isArray(row.inbody_history) ? row.inbody_history : [];
  return {
    id: row.id,
    displayName: row.display_name ?? "冒險者",
    level: row.level,
    xp: row.xp,
    xpToNext: row.xp_to_next,
    str: row.str,
    vit: row.vit,
    agi: row.agi,
    san: row.san,
    inbodyHistory: history,
    dailyCalorieGoal: row.daily_calorie_goal ?? 2200,
    dailyProteinGoal: row.daily_protein_goal ?? 150,
    dailyCarbsGoal: row.daily_carbs_goal ?? 250,
    dailyFatGoal: row.daily_fat_goal ?? 70,
    dailyWaterGoalMl: row.daily_water_goal_ml ?? 2000,
    dailyWorkoutVolumeGoalKg: row.daily_workout_volume_goal_kg ?? null,
    dailySodiumGoalMg: row.daily_sodium_goal_mg ?? 2300,
    dailyFiberGoalG: row.daily_fiber_goal_g ?? 25,
    nutritionGoalsInbodyDate: row.nutrition_goals_inbody_date ?? undefined,
  };
}

export function rowToBodyGoals(row: ProfileRow): BodyGoals {
  return {
    targetWeightKg: row.target_weight_kg ?? DEFAULT_BODY_GOALS.targetWeightKg,
    targetBodyFatPct:
      row.target_body_fat_pct ?? DEFAULT_BODY_GOALS.targetBodyFatPct,
    targetMuscleKg: row.target_muscle_kg ?? DEFAULT_BODY_GOALS.targetMuscleKg,
  };
}

export function rowToWorkout(row: {
  id: string;
  exercise_name: string;
  weight_kg: number | null;
  reps: number;
  sets: number;
  log_date: string;
  created_at: string;
  logged_at?: string | null;
  load_type?: string | null;
  extra_weight_kg?: number | null;
  assist_kg?: number | null;
  set_details?: WorkoutLog["setDetails"] | null;
}): WorkoutLog {
  const setDetails = Array.isArray(row.set_details)
    ? row.set_details
    : undefined;
  return {
    id: row.id,
    exerciseName: row.exercise_name,
    loadType: (row.load_type as WorkoutLog["loadType"]) ?? "bilateral",
    weightKg: Number(row.weight_kg) || 0,
    extraWeightKg: row.extra_weight_kg != null ? Number(row.extra_weight_kg) : undefined,
    assistKg: row.assist_kg != null ? Number(row.assist_kg) : undefined,
    reps: row.reps,
    sets: row.sets,
    setDetails,
    logDate: normalizeDateKey(row.log_date),
    loggedAt: row.logged_at ?? row.created_at,
  };
}

export function rowToFavoriteWorkout(row: {
  id: string;
  name: string;
  category?: string | null;
  kind?: string | null;
  exercises: FavoriteWorkout["exercises"];
}): FavoriteWorkout {
  const kind =
    row.kind === "menu"
      ? ("menu" as const)
      : row.kind === "collection"
        ? ("collection" as const)
        : ("exercise" as const);
  return {
    id: row.id,
    name: row.name,
    category: normalizeWorkoutCategory(row.category),
    kind,
    exercises: Array.isArray(row.exercises) ? row.exercises : [],
  };
}

export function rowToDiet(row: {
  id: string;
  food_name: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  sodium_mg?: number | null;
  fiber_g?: number | null;
  created_at: string;
  logged_at?: string | null;
  meal_type: string | null;
}): DietLog {
  return {
    id: row.id,
    foodName: row.food_name,
    calories: row.calories,
    proteinG: Number(row.protein_g),
    carbsG: Number(row.carbs_g),
    fatG: Number(row.fat_g),
    sodiumMg: row.sodium_mg != null ? Number(row.sodium_mg) : 0,
    fiberG: row.fiber_g != null ? Number(row.fiber_g) : 0,
    loggedAt: row.logged_at ?? row.created_at,
    mealType: (row.meal_type as DietLog["mealType"]) ?? undefined,
  };
}

export function rowToFavoriteMeal(row: {
  id: string;
  name: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  sodium_mg?: number | null;
  fiber_g?: number | null;
  default_meal_type: string | null;
  bundle_name?: string | null;
}): FavoriteMeal {
  return {
    id: row.id,
    name: row.name,
    bundleName: row.bundle_name ?? undefined,
    calories: row.calories,
    proteinG: Number(row.protein_g),
    carbsG: Number(row.carbs_g),
    fatG: Number(row.fat_g),
    sodiumMg: row.sodium_mg != null ? Number(row.sodium_mg) : 0,
    fiberG: row.fiber_g != null ? Number(row.fiber_g) : 0,
    defaultMealType:
      (row.default_meal_type as FavoriteMeal["defaultMealType"]) ?? undefined,
  };
}

export function rowToWater(row: {
  id: string;
  amount_ml: number;
  log_date: string;
  created_at: string;
  logged_at?: string | null;
}): WaterLogEntry {
  return {
    id: row.id,
    amountMl: row.amount_ml,
    logDate: normalizeDateKey(row.log_date),
    loggedAt: row.logged_at ?? row.created_at,
  };
}

export function rowToWorkoutSettlement(row: {
  log_date: string;
  grade: string;
  payload: DailyWorkoutSettlement;
  logged_at: string;
}): DailyWorkoutSettlement {
  return {
    ...row.payload,
    grade: row.grade as DailyWorkoutSettlement["grade"],
    logDate: normalizeDateKey(row.log_date),
    loggedAt: row.logged_at,
  };
}

export function rowToDietSettlement(row: {
  log_date: string;
  grade: string;
  payload: DailyDietSettlement;
  logged_at: string;
}): DailyDietSettlement {
  return {
    ...row.payload,
    grade: row.grade as DailyDietSettlement["grade"],
    logDate: normalizeDateKey(row.log_date),
    loggedAt: row.logged_at,
  };
}

export function rowToWeeklyGrade(row: {
  year: number;
  week_number: number;
  grade: string;
  ai_summary: string;
}): WeeklyGrade {
  return {
    weekLabel: `W${row.week_number}`,
    grade: row.grade as WeeklyGrade["grade"],
    summary: row.ai_summary,
    year: row.year,
    weekNumber: row.week_number,
  };
}
