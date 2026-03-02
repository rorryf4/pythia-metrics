import type { OffenseInput, DefenseInput, GameInput } from "../types/game";
import type { AdvantageScore } from "../types/sheet";

function clamp(value: number, min = -1, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

interface TrenchesAdvantage {
  olPass: AdvantageScore;
  olRun: AdvantageScore;
}

function computeTrenchesForTeam(
  offense: OffenseInput,
  defense: DefenseInput,
  isPassingWeatherSuppressed: boolean
): TrenchesAdvantage {
  const passBase = offense.ol.passBlockGrade - defense.front.passRushGrade;
  const runBase = offense.ol.runBlockGrade - defense.front.runDefenseGrade;

  let passAdv = passBase;
  let runAdv = runBase;

  if (isPassingWeatherSuppressed) {
    passAdv -= 0.2; // bad passing weather hurts pass protection edge
    runAdv += 0.1;  // slightly boosts run edge importance
  }

  return {
    olPass: {
      advantage: clamp(passAdv),
      reasoning: "Heuristic OL pass protection advantage vs pass rush, adjusted for weather.",
    },
    olRun: {
      advantage: clamp(runAdv),
      reasoning: "Heuristic OL run blocking advantage vs run defense, adjusted for weather.",
    },
  };
}

export function computeTrenches(game: GameInput) {
  const isBadPassWeather =
    game.conditions.windSpeed > 20 || (game.conditions.precipitation && game.conditions.windSpeed > 10);

  const home = computeTrenchesForTeam(
    game.homeTeam.offense,
    game.awayTeam.defense,
    isBadPassWeather
  );
  const away = computeTrenchesForTeam(
    game.awayTeam.offense,
    game.homeTeam.defense,
    isBadPassWeather
  );

  return { home, away };
}
