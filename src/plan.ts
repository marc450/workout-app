export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "quads"
  | "hamstrings"
  | "glutes"
  | "adductors"
  | "calves"
  | "abs";

export const MUSCLE_GROUPS: MuscleGroup[] = [
  "chest",
  "back",
  "shoulders",
  "biceps",
  "triceps",
  "quads",
  "hamstrings",
  "glutes",
  "adductors",
  "calves",
  "abs",
];

export type Exercise = {
  slug: string; // stable id, e.g. "bench-press-barbell"
  name: string;
  muscle: MuscleGroup; // used for weekly volume
  sets: number;
  repMin: number;
  repMax: number;
  restSec: number;
  incrementKg: number; // jump for the progression hint (the stepper always moves 1 kg)
  perSide?: boolean; // reps are per leg or arm, show "/ side"
  bodyweight?: boolean; // weight field means added load, default 0
  repsOnly?: boolean; // no sensible way to add load: hide the weight stepper, progress by reps
};

export type Mode = "gym" | "travel";
export const MODES: Mode[] = ["gym", "travel"];
export function isMode(value: string | null | undefined): value is Mode {
  return value === "gym" || value === "travel";
}

export type DayKey = "push" | "pull" | "legs" | "upper" | "lower";

export type Day = {
  key: DayKey;
  weekday: 1 | 2 | 3 | 4 | 5; // 1 = Monday
  title: string;
  exercises: Exercise[];
};

export const PLAN: Day[] = [
  {
    key: "push",
    weekday: 1,
    title: "Push",
    exercises: [
      { slug: "bench-press-barbell", name: "Bench Press (Barbell)", muscle: "chest", sets: 3, repMin: 6, repMax: 10, restSec: 150, incrementKg: 2.5 },
      { slug: "shoulder-press-dumbbell", name: "Shoulder Press (Dumbbell)", muscle: "shoulders", sets: 3, repMin: 10, repMax: 12, restSec: 120, incrementKg: 2 },
      { slug: "low-cable-fly", name: "Low Cable Fly", muscle: "chest", sets: 4, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5 },
      { slug: "triceps-extension-dumbbell", name: "Triceps Extension (Dumbbell)", muscle: "triceps", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2 },
      { slug: "lateral-raise-dumbbell", name: "Lateral Raise (Dumbbell)", muscle: "shoulders", sets: 3, repMin: 12, repMax: 20, restSec: 90, incrementKg: 2 },
      { slug: "rope-pushdown", name: "Rope Pushdown", muscle: "triceps", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5 },
    ],
  },
  {
    key: "pull",
    weekday: 2,
    title: "Pull",
    exercises: [
      { slug: "bent-over-row-barbell", name: "Bent Over Row (Barbell)", muscle: "back", sets: 3, repMin: 6, repMax: 10, restSec: 150, incrementKg: 2.5 },
      { slug: "lat-pulldown", name: "Lat Pulldown", muscle: "back", sets: 3, repMin: 8, repMax: 12, restSec: 120, incrementKg: 2.5 },
      { slug: "biceps-curl-dumbbell", name: "Biceps Curl (Dumbbell)", muscle: "biceps", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2 },
      { slug: "face-pull", name: "Face Pull", muscle: "shoulders", sets: 3, repMin: 15, repMax: 25, restSec: 90, incrementKg: 2.5 },
      { slug: "hammer-curl-dumbbell", name: "Hammer Curl (Dumbbell)", muscle: "biceps", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2 },
    ],
  },
  {
    key: "legs",
    weekday: 3,
    title: "Legs",
    exercises: [
      { slug: "leg-press", name: "Leg Press", muscle: "quads", sets: 4, repMin: 8, repMax: 12, restSec: 150, incrementKg: 5 },
      { slug: "leg-extension", name: "Leg Extension", muscle: "quads", sets: 4, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5 },
      { slug: "seated-leg-curl", name: "Seated Leg Curl", muscle: "hamstrings", sets: 3, repMin: 10, repMax: 12, restSec: 90, incrementKg: 2.5 },
      { slug: "adductor-machine", name: "Adductor Machine", muscle: "adductors", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5 },
      { slug: "standing-calf-raise", name: "Standing Calf Raise", muscle: "calves", sets: 4, repMin: 10, repMax: 15, restSec: 90, incrementKg: 5 },
    ],
  },
  {
    key: "upper",
    weekday: 4,
    title: "Upper",
    exercises: [
      { slug: "pull-up", name: "Pull Up", muscle: "back", sets: 3, repMin: 5, repMax: 10, restSec: 150, incrementKg: 2.5, bodyweight: true },
      { slug: "incline-press-dumbbell", name: "Incline Press (Dumbbell)", muscle: "chest", sets: 3, repMin: 8, repMax: 10, restSec: 120, incrementKg: 2 },
      { slug: "chest-supported-row", name: "Chest-Supported Row", muscle: "back", sets: 3, repMin: 8, repMax: 12, restSec: 120, incrementKg: 2.5 },
      { slug: "shoulder-press-machine", name: "Shoulder Press (Machine)", muscle: "shoulders", sets: 3, repMin: 10, repMax: 12, restSec: 120, incrementKg: 2.5 },
      { slug: "cable-lateral-raise", name: "Cable Lateral Raise", muscle: "shoulders", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5 },
      { slug: "incline-curl-dumbbell", name: "Incline Curl (Dumbbell)", muscle: "biceps", sets: 3, repMin: 10, repMax: 15, restSec: 90, incrementKg: 2 },
      { slug: "overhead-cable-triceps-extension", name: "Overhead Cable Triceps Extension", muscle: "triceps", sets: 3, repMin: 10, repMax: 15, restSec: 90, incrementKg: 2.5 },
    ],
  },
  {
    key: "lower",
    weekday: 5,
    title: "Lower",
    exercises: [
      { slug: "hip-thrust", name: "Hip Thrust", muscle: "glutes", sets: 4, repMin: 8, repMax: 12, restSec: 150, incrementKg: 5 },
      { slug: "romanian-deadlift-barbell", name: "Romanian Deadlift (Barbell)", muscle: "hamstrings", sets: 3, repMin: 8, repMax: 10, restSec: 150, incrementKg: 2.5 },
      { slug: "back-extension-45", name: "45° Back Extension", muscle: "glutes", sets: 3, repMin: 10, repMax: 15, restSec: 90, incrementKg: 2.5, bodyweight: true },
      { slug: "single-leg-leg-extension", name: "Single-Leg Leg Extension", muscle: "quads", sets: 2, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5, perSide: true },
      { slug: "seated-calf-raise", name: "Seated Calf Raise", muscle: "calves", sets: 3, repMin: 12, repMax: 20, restSec: 90, incrementKg: 5 },
      { slug: "cable-crunch", name: "Cable Crunch", muscle: "abs", sets: 4, repMin: 12, repMax: 15, restSec: 90, incrementKg: 2.5 },
    ],
  },
];

/**
 * Travel mode: hotel-room replacements, same day structure. Assumes only what a room offers:
 * floor, bed, chair, desk, wall, door with handle, a towel, water bottles and a backpack you can load.
 * Separate slugs keep travel history apart from gym history; the muscle group keeps weekly volume honest.
 */
export const TRAVEL_PLAN: Record<DayKey, Exercise[]> = {
  push: [
    { slug: "travel-push-up", name: "Push-up (feet on bed)", muscle: "chest", sets: 3, repMin: 8, repMax: 20, restSec: 120, incrementKg: 2.5, bodyweight: true },
    { slug: "travel-pike-push-up-elevated", name: "Pike Push-up (feet on bed)", muscle: "shoulders", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-slow-push-up", name: "Slow Wide Push-up (3 s down)", muscle: "chest", sets: 3, repMin: 10, repMax: 15, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-desk-skull-crusher", name: "Desk-edge Skull Crusher", muscle: "triceps", sets: 3, repMin: 10, repMax: 15, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-bench-dip", name: "Chair Dip (feet on bed)", muscle: "triceps", sets: 3, repMin: 10, repMax: 20, restSec: 90, incrementKg: 2.5, bodyweight: true },
    { slug: "travel-bottle-lateral-raise", name: "Bottle Lateral Raise", muscle: "shoulders", sets: 3, repMin: 15, repMax: 25, restSec: 90, incrementKg: 0.5 },
  ],
  pull: [
    { slug: "travel-backpack-row", name: "Backpack Row (one arm)", muscle: "back", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 2.5, perSide: true },
    { slug: "travel-towel-row", name: "Towel Row (under desk or door handle)", muscle: "back", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-backpack-curl", name: "Backpack Curl", muscle: "biceps", sets: 3, repMin: 10, repMax: 15, restSec: 90, incrementKg: 2.5 },
    { slug: "travel-towel-iso-curl", name: "Towel Isometric Curl (5 s holds)", muscle: "biceps", sets: 3, repMin: 8, repMax: 12, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-ytw-raise", name: "Prone Y-T-W Raise (on bed)", muscle: "shoulders", sets: 3, repMin: 12, repMax: 15, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
  ],
  legs: [
    { slug: "travel-bulgarian-split-squat", name: "Bulgarian Split Squat (rear foot on bed)", muscle: "quads", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 2.5, bodyweight: true, perSide: true },
    { slug: "travel-sissy-squat", name: "Sissy Squat (hold door frame)", muscle: "quads", sets: 3, repMin: 12, repMax: 20, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-towel-leg-curl", name: "Towel Leg Curl / Nordic Negative", muscle: "hamstrings", sets: 3, repMin: 8, repMax: 12, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-copenhagen-plank", name: "Copenhagen Plank (5 s holds)", muscle: "adductors", sets: 3, repMin: 6, repMax: 10, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true, perSide: true },
    { slug: "travel-single-leg-calf-raise", name: "Single-leg Calf Raise (on book)", muscle: "calves", sets: 3, repMin: 12, repMax: 20, restSec: 90, incrementKg: 2.5, bodyweight: true, perSide: true },
  ],
  upper: [
    { slug: "travel-door-row", name: "Door-handle Towel Row", muscle: "back", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-decline-push-up", name: "Decline Push-up (feet on chair)", muscle: "chest", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 2.5, bodyweight: true },
    { slug: "travel-chest-supported-backpack-row", name: "Backpack Row (chest on bed edge)", muscle: "back", sets: 3, repMin: 10, repMax: 15, restSec: 120, incrementKg: 2.5 },
    { slug: "travel-pike-push-up", name: "Pike Push-up", muscle: "shoulders", sets: 3, repMin: 8, repMax: 15, restSec: 120, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-bottle-lateral-raise-2", name: "Bottle Lateral Raise", muscle: "shoulders", sets: 3, repMin: 15, repMax: 25, restSec: 90, incrementKg: 0.5 },
  ],
  lower: [
    { slug: "travel-single-leg-hip-thrust", name: "Single-leg Hip Thrust (shoulders on bed)", muscle: "glutes", sets: 4, repMin: 8, repMax: 15, restSec: 120, incrementKg: 2.5, bodyweight: true, perSide: true },
    { slug: "travel-towel-leg-curl-2", name: "Towel Leg Curl / Nordic Negative", muscle: "hamstrings", sets: 3, repMin: 8, repMax: 12, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-reverse-hyper", name: "Reverse Hyper (hips on bed edge)", muscle: "glutes", sets: 3, repMin: 12, repMax: 20, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-reverse-nordic", name: "Reverse Nordic / Sissy Squat", muscle: "quads", sets: 2, repMin: 8, repMax: 15, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
    { slug: "travel-seated-calf-raise", name: "Seated Calf Raise (backpack on knees)", muscle: "calves", sets: 4, repMin: 15, repMax: 25, restSec: 90, incrementKg: 2.5 },
    { slug: "travel-hollow-crunch", name: "Hollow-body Crunch", muscle: "abs", sets: 4, repMin: 12, repMax: 20, restSec: 90, incrementKg: 0, bodyweight: true, repsOnly: true },
  ],
};

/**
 * Exercises dropped from the plan. Kept only so logged history still resolves to a name
 * and a muscle group (progress pages, weekly volume). Never shown as a planned exercise.
 */
export const RETIRED_EXERCISES: Exercise[] = [
  { slug: "lying-leg-curl", name: "Lying Leg Curl", muscle: "hamstrings", sets: 3, repMin: 10, repMax: 12, restSec: 90, incrementKg: 2.5 },
];

export const DAY_BY_KEY: Record<DayKey, Day> = Object.fromEntries(
  PLAN.map((d) => [d.key, d]),
) as Record<DayKey, Day>;

export const EXERCISE_BY_SLUG: Record<string, Exercise> = Object.fromEntries([
  ...PLAN.flatMap((d) => d.exercises.map((e) => [e.slug, e] as const)),
  ...Object.values(TRAVEL_PLAN).flatMap((list) => list.map((e) => [e.slug, e] as const)),
  ...RETIRED_EXERCISES.map((e) => [e.slug, e] as const),
]);

export function exercisesFor(dayKey: DayKey, mode: Mode): Exercise[] {
  return mode === "travel" ? TRAVEL_PLAN[dayKey] : DAY_BY_KEY[dayKey].exercises;
}

export function isTravelSlug(slug: string): boolean {
  return slug.startsWith("travel-");
}

export function dayForWeekday(weekday: number): Day | null {
  return PLAN.find((d) => d.weekday === weekday) ?? null;
}

export function isDayKey(value: string): value is DayKey {
  return value in DAY_BY_KEY;
}

export function targetLabel(e: Exercise): string {
  return `${e.sets} × ${e.repMin}-${e.repMax}${e.perSide ? " / side" : ""}`;
}
