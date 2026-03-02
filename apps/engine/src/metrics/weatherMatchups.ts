import type { GameInput, WeatherInput } from "../types/game";
import type { WeatherMatchups } from "../types/sheet";

/**
 * Compute wind index [0, 1]
 * 0 = calm, 1 = max relevant wind (25+ mph)
 */
function computeWindIndex(weather: WeatherInput): number {
  const base = weather.windMph;
  const gust = weather.windGustMph ?? weather.windMph;
  const effective = Math.max(base, gust);
  const maxRelevant = 25; // 25+ mph is "max bad"
  const clamped = Math.max(0, Math.min(maxRelevant, effective));
  return clamped / maxRelevant; // 0–1
}

/**
 * Compute cold index [0, 1]
 * 0 = comfortable (50F+), 1 = max cold penalty (20F or below)
 */
function computeColdIndex(weather: WeatherInput): number {
  // Cold penalty below ~50F, max at ~20F and below
  const t = weather.temperatureF;
  if (t >= 50) return 0;
  const minTemp = 20;
  const clamped = Math.max(minTemp, Math.min(50, t));
  return (50 - clamped) / (50 - minTemp); // 0–1
}

/**
 * Compute precipitation index [0, 1]
 * 0 = dry, 1 = heavy snow/rain
 */
function computePrecipIndex(weather: WeatherInput): number {
  if (weather.precipitationType === 'none') return 0;
  // Snow is a bit harsher than rain at same intensity
  const typeFactor = weather.precipitationType === 'snow' ? 1.2 : 1.0;
  const raw = weather.precipitationIntensity * typeFactor;
  return Math.max(0, Math.min(1, raw));
}

/**
 * Adjust weather impact based on field type
 * Dome = no impact, turf = reduced impact, grass = full impact
 */
function adjustForFieldType(base: number, weather: WeatherInput): number {
  if (weather.fieldType === 'dome') return 0; // no weather impact
  if (weather.fieldType === 'turf') return base * 0.7; // turf mitigates some impact
  return base; // grass = full impact
}

interface WeatherSideContext {
  weather: WeatherInput;
  runLean: number;                // 0–1
  wrExplosiveness: number;        // 0–1
  schemeVerticality: number;      // 0–1
  ballSecurity: number;           // 0–1
  trenchScore: number;            // [-1, 1]
  isHome: boolean;
}

/**
 * Compute weather score for one side
 * Returns [-1, 1] where positive = weather helps this team
 */
function computeWeatherForSide(ctx: WeatherSideContext): number {
  const {
    weather,
    runLean,
    wrExplosiveness,
    schemeVerticality,
    ballSecurity,
    trenchScore,
    isHome,
  } = ctx;

  const windIndex = computeWindIndex(weather);
  const coldIndex = computeColdIndex(weather);
  const precipIndex = computePrecipIndex(weather);

  // Pass reliance: more pass-heavy, more hurt by wind/precip/cold
  const passReliance = 1 - runLean;

  const deepReliance =
    0.5 * wrExplosiveness +
    0.5 * schemeVerticality;

  // Normalize trenchScore [-1,1] → [0,1] for run robustness
  const trenchRunRobustness = (trenchScore + 1) / 2;

  // Adjust indices for field type early
  const adjustedWindIndex = adjustForFieldType(windIndex, weather);
  const adjustedColdIndex = adjustForFieldType(coldIndex, weather);
  const adjustedPrecipIndex = adjustForFieldType(precipIndex, weather);

  // Base impact severity from environment (after field adjustment)
  const envSeverity = adjustedWindIndex + adjustedColdIndex + adjustedPrecipIndex;

  // 1) Penalties to passing game
  const windPenalty =
    adjustedWindIndex * (0.6 * passReliance + 0.4 * deepReliance);

  const precipPassingPenalty =
    adjustedPrecipIndex * (0.5 * passReliance + 0.5 * deepReliance);

  const coldPassingPenalty =
    adjustedColdIndex * 0.3 * passReliance;

  // 2) Ball security penalty (slick ball, footing)
  const ballSecurityPenalty =
    adjustedPrecipIndex * 0.4 * (1 - ballSecurity) +
    adjustedColdIndex * 0.2 * (1 - ballSecurity);

  // 3) Run game boost in bad conditions, boosted by trenches
  const runBoostBase =
    (adjustedWindIndex * 0.2 + adjustedPrecipIndex * 0.4 + adjustedColdIndex * 0.3) *
    runLean;

  const runBoost =
    runBoostBase * (0.5 + 0.5 * trenchRunRobustness); // trenches amplify run advantage

  // 4) Home familiarity bonus in bad weather
  const homeFamiliarity =
    isHome ? 0.05 * envSeverity : 0;

  const rawImpact =
    runBoost +
    homeFamiliarity -
    (windPenalty + precipPassingPenalty + coldPassingPenalty + ballSecurityPenalty);

  // Scale to be meaningful but bounded
  const SCALE = 1.2;
  const scaled = rawImpact * SCALE;

  const clamped = Math.max(-1, Math.min(1, scaled));
  return clamped;
}

/**
 * Compute weather matchups for both teams
 */
export function computeWeatherMatchups(
  game: GameInput,
  trenches: { homeTrenchScore: number; awayTrenchScore: number },
): WeatherMatchups {
  const { weather, homeTeam, awayTeam } = game;

  const homeWeatherScore = computeWeatherForSide({
    weather,
    runLean: homeTeam.offense.script.runLean,
    wrExplosiveness: homeTeam.offense.explosives.wrExplosiveness,
    schemeVerticality: homeTeam.offense.explosives.schemeVerticality,
    ballSecurity: homeTeam.offense.volatility.ballSecurity,
    trenchScore: trenches.homeTrenchScore,
    isHome: true,
  });

  const awayWeatherScore = computeWeatherForSide({
    weather,
    runLean: awayTeam.offense.script.runLean,
    wrExplosiveness: awayTeam.offense.explosives.wrExplosiveness,
    schemeVerticality: awayTeam.offense.explosives.schemeVerticality,
    ballSecurity: awayTeam.offense.volatility.ballSecurity,
    trenchScore: trenches.awayTrenchScore,
    isHome: false,
  });

  return {
    homeWeatherScore,
    awayWeatherScore,
  };
}

/**
 * Compute weather edge for the underdog
 * Positive = weather helps dog
 * Negative = weather helps favorite
 */
export function computeWeatherEdgeForDog(
  matchups: WeatherMatchups,
  dogIsHome: boolean,
): number {
  const dogScore = dogIsHome
    ? matchups.homeWeatherScore
    : matchups.awayWeatherScore;

  const favoriteScore = dogIsHome
    ? matchups.awayWeatherScore
    : matchups.homeWeatherScore;

  const edge = dogScore - favoriteScore;
  return Math.max(-1, Math.min(1, edge));
}
