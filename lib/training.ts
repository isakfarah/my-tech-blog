import training from "../content/training.json";

/** One full training week. `week` is its Monday, as YYYY-MM-DD. */
export interface TrainingWeek {
  week: string;
  km: number;
  longest: number;
}

interface TrainingLog {
  goal: string;
  best: string;
  race: { name: string; date: string } | null;
  weeks: TrainingWeek[];
}

const WEEKS_SHOWN = 12;

const toSeconds = (time: string) =>
  time.split(":").reduce((total, part) => total * 60 + Number(part), 0);

export function getTraining() {
  const { goal, best, race, weeks } = training as TrainingLog;
  const gap = Math.max(0, toSeconds(best) - toSeconds(goal));

  return {
    goal,
    best,
    race,
    weeks: weeks.slice(-WEEKS_SHOWN),
    gap: `${Math.floor(gap / 60)}:${String(gap % 60).padStart(2, "0")}`,
  };
}
