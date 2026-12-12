export type Category =
  | "Haut du corps"
  | "Bas du corps"
  | "Abdos & Gainage"
  | "Cardio"
  | "Mobilité";

export type Level = "Débutant" | "Intermédiaire" | "Avancé";

export const CATEGORIES: Category[] = [
  "Haut du corps",
  "Bas du corps",
  "Abdos & Gainage",
  "Cardio",
  "Mobilité",
];

export const LEVELS: Level[] = ["Débutant", "Intermédiaire", "Avancé"];

export type Target =
  | { kind: "reps"; sets: number; reps: number }
  | { kind: "time"; seconds: number };

export interface Exercise {
  id: string;
  name: string;
  category: Category;
  level: Level;
  muscles: string[];
  steps: string[];
  target: Target;
}

export interface Entry {
  id: string;
  exerciseId: string;
  name: string;
  /** Date locale au format AAAA-MM-JJ */
  date: string;
  ts: number;
  sets?: number;
  reps?: number;
  seconds?: number;
}
