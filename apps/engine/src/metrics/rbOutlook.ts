import type { GameInput, OffenseInput, DefenseInput } from "../types/game";
import type { PythiaGameSheet, RbOutlook } from "../types/sheet";

interface RbOutlooks {
  home: RbOutlook;
  away: RbOutlook;
}

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

function computeSingleRbOutlook(
  offense: OffenseInput,
  defense: DefenseInput,
  runAdvantage: number,
  teamId: string,
  favoriteTeamId: string
): RbOutlook {
  // a) RB talent score (0–1)
  const rb = offense.rb1;
  const rbTalent =
    0.4 * rb.visionGrade +
    0.3 * rb.powerGrade +
    0.3 * rb.explosiveness;

  // b) Run trenches advantage normalized to [0, 1]
  const runAdv = runAdvantage; // -1 to 1
  const runAdvNorm = (runAdv + 1) / 2; // [0, 1]

  // c) Run fit discipline (defense)
  const runFit = defense.front.runFitDiscipline; // 0–1
  const runDef = defense.front.runDefenseGrade;  // 0–1

  // d) Simple script flag
  const isFavorite = teamId === favoriteTeamId;
  const scriptFlag = isFavorite ? 0.1 : -0.1;

  // e) Environment Score (0–1)
  // Good RB, positive run advantage, undisciplined run fits → high environmentScore
  let envRaw =
    0.4 * rbTalent +
    0.3 * runAdvNorm +
    0.2 * (1 - runFit) +
    0.1 * (scriptFlag + 0.1); // shift slightly positive

  const environmentScore = clamp01(envRaw);

  // f) Suppression Risk (0–1)
  // High when: negative trenches, disciplined fits, high run defense, underdog
  const negativeRunAdv = Math.max(0, -runAdv); // 0 if runAdv >= 0, else up to 1

  let supRaw =
    0.4 * negativeRunAdv +           // front living in backfield
    0.3 * runFit +                   // disciplined fits choke cutback lanes
    0.2 * runDef +                   // high raw run defense
    0.1 * (scriptFlag < 0 ? 1 : 0);  // underdog has extra risk of game script killing carries

  const suppressionRisk = clamp01(supRaw);

  // g) Reasoning
  const reasoning = "RB talent vs run trenches and front-seven run fits, adjusted for basic game script (favorite vs underdog).";

  return {
    environmentScore,
    suppressionRisk,
    reasoning,
  };
}

export function computeRbOutlooks(
  game: GameInput,
  trenches: PythiaGameSheet["trenches"],
  favoriteTeamId: string
): RbOutlooks {
  // Home RB outlook
  const home = computeSingleRbOutlook(
    game.homeTeam.offense,
    game.awayTeam.defense,
    trenches.home.olRun.advantage,
    game.homeTeam.teamId,
    favoriteTeamId
  );

  // Away RB outlook
  const away = computeSingleRbOutlook(
    game.awayTeam.offense,
    game.homeTeam.defense,
    trenches.away.olRun.advantage,
    game.awayTeam.teamId,
    favoriteTeamId
  );

  return { home, away };
}
