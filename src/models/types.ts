export interface Exercise {
  id: string;
  name: string;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  reps: number;
}

export interface WorkoutDay {
  /** 1 = Monday, 2 = Tuesday, ..., 7 = Sunday */
  weekday: number;
  exercises: WorkoutExercise[];
}

export interface TrainingProgram {
  days: WorkoutDay[];
}

export interface TrainingLog {
  /** YYYY-MM-DD */
  date: string;
  exerciseId: string;
  /** 1-indexed set number */
  setNumber: number;
  weight: string;
}
