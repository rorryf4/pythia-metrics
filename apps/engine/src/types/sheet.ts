export interface MatchupScore {
  advantage: number; // -1 to +1
  reasoning: string;
}

export interface AdvantageScore extends MatchupScore {}

export interface WrCbMatchups {
  homeWrMismatchScore: number; // -1 to +1
  awayWrMismatchScore: number; // -1 to +1
  /**
   * "Edge for dog": dogScore - favoriteScore, clamped [-1, 1].
   * Positive = WR/CB matchups favor the underdog.
   * Negative = favor the favorite.
   */
  wrMismatchEdgeForDog: number; // -1 to +1
}

export interface WrCbArchetypeMismatch {
  favoriteScore: number;          // -1 to 1
  dogScore: number;               // -1 to 1
  advantageForFavorite: number;   // difference
  advantageForDog: number;        // negative difference
  reasonsFavorite: string[];
  reasonsDog: string[];
}

export interface RedZoneEdge {
  favoriteScore: number;         // -1 to 1
  dogScore: number;              // -1 to 1
  advantageForFavorite: number;  // favoriteScore - dogScore
  advantageForDog: number;       // dogScore - favoriteScore
  reasonsFavorite: string[];
  reasonsDog: string[];
}

export interface SpecialTeamsVolatility {
  favoriteChaosIndex: number;  // -1 to 1
  dogChaosIndex: number;       // -1 to 1
  volatilityForDog: number;    // -1 to 1
  reasons: string[];
}

export interface RefMatchups {
  homeRefsScore: number; // -1 to +1
  awayRefsScore: number; // -1 to +1
}

export interface ExplosiveMatchups {
  homeExplosivesScore: number; // -1 to +1
  awayExplosivesScore: number; // -1 to +1
}

export interface VolatilityMatchups {
  homeVolatilityScore: number; // -1 to +1
  awayVolatilityScore: number; // -1 to +1
}

export interface GameStateMatchups {
  homeGameStateScore: number; // -1 to +1
  awayGameStateScore: number; // -1 to +1
}

export interface WeatherMatchups {
  homeWeatherScore: number; // -1 to +1
  awayWeatherScore: number; // -1 to +1
}

export interface MomentumMatchups {
  homeMomentumScore: number; // -1 to +1
  awayMomentumScore: number; // -1 to +1
}

export interface PassRushMatchups {
  /**
   * Comfort of the home passing offense vs the away pass rush.
   * -1 = miserable matchup, 0 = neutral, 1 = very comfortable.
   */
  homePassProComfort: number; // -1 to +1

  /**
   * Comfort of the away passing offense vs the home pass rush.
   */
  awayPassProComfort: number; // -1 to +1

  /**
   * Edge for the underdog:
   * dogComfort - favoriteComfort, clamped [-1, 1].
   * Positive = dog is more comfortable vs pass rush than favorite is.
   * Negative = favorite is more comfortable.
   */
  passRushEdgeForDog: number; // -1 to +1
}

export interface SchemeMatchupScore {
  advantage: number; // -1 to +1 for the offense in question
  reasoning: string;
}

export interface SchemeMatchups {
  home: SchemeMatchupScore;
  away: SchemeMatchupScore;
}

/**
 * Upset Risk Factors
 *
 * CRITICAL SIGN CONVENTION:
 * ALL factors use consistent semantics:
 *   Positive value (+) = increases underdog win probability
 *   Negative value (-) = decreases underdog win probability (favors favorite)
 *   Range: [-1, 1] for all fields
 *
 * This ensures the upset risk calculation has a uniform interpretation.
 */
export interface UpsetRiskFactors {
  // Positive = dog has better trenches (OL pass/run vs DL)
  trenchesEdgeForDog: number;

  // Positive = dog has more explosive play potential
  explosiveEdgeForDog: number;

  // Positive = dog's offensive scheme has better matchup
  schemeEdgeForDog: number;

  // Positive = dog benefits from higher game chaos/variance
  volatilityEdgeForDog: number;

  // Positive = refs' tendencies favor dog's style
  refTiltForDog: number;

  // Positive = weather conditions help dog more than favorite
  weatherEdgeForDog: number;

  // Positive = dog has better RB path/environment
  rbEdgeForDog: number;

  // Positive = dog has better WR/CB matchups overall
  wrCbEdgeForDog: number;

  // Positive = archetype-specific WR/CB matchups favor dog
  wrCbArchetypeEdgeForDog: number;

  // Positive = dog has better RZ finishing vs defensive resistance
  redZoneEdgeForDog: number;

  // Positive = special teams chaos favors dog
  specialTeamsVolatilityForDog: number;

  // Positive = expected game script/flow favors dog
  gameStateEdgeForDog: number;

  // Positive = dog has momentum/form/pressure handling advantage
  momentumEdgeForDog: number;

  // Positive = dog's pass protection is more comfortable vs opponent's rush
  passRushEdgeForDog: number;
}

export interface UpsetRisk {
  favoriteTeamId: string;
  underdogTeamId: string;
  riskScore: number;  // 0 to 1
  factors: UpsetRiskFactors;
}

/**
 * Spread Edge
 *
 * Estimates how likely the favorite is to cover the spread.
 * Emphasizes stability, control, repeatability, and matchup leverage.
 * Excludes volatility/chaos factors that benefit upset risk.
 *
 * SIGN CONVENTION:
 *   Positive (+) = favorite likely to cover the spread
 *   Negative (-) = favorite unlikely to cover (dog covers)
 *   Range: [-1, 1]
 */
export interface SpreadEdge {
  score: number;               // -1 to 1; positive = favorite likely to cover
  reasons: string[];           // human-readable explanations (2–5)
  factorBreakdown: {           // per-factor contributions
    [key: string]: number;     // each normalized to [-1, 1]
  };
}

export type EdgeTilt = "strongDog" | "mildDog" | "neutral" | "mildFav" | "strongFav";

export interface FactorCommentary {
  trenches: { tilt: EdgeTilt; text: string };
  explosive: { tilt: EdgeTilt; text: string };
  scheme: { tilt: EdgeTilt; text: string };
  volatility: { tilt: EdgeTilt; text: string };
  refs: { tilt: EdgeTilt; text: string };
  weather: { tilt: EdgeTilt; text: string };
  rb: { tilt: EdgeTilt; text: string };
  wrCb: { tilt: EdgeTilt; text: string };
  wrCbArchetype: { tilt: EdgeTilt; text: string };
  redZone: { tilt: EdgeTilt; text: string };
  specialTeams: { tilt: EdgeTilt; text: string };
  gameState: { tilt: EdgeTilt; text: string };
  momentum: { tilt: EdgeTilt; text: string };
  passRush: { tilt: EdgeTilt; text: string };
}

export interface PythiaCommentary {
  factors: FactorCommentary;
}

export interface RbOutlook {
  environmentScore: number; // 0–1, higher = better conditions for RB1's ground game
  suppressionRisk: number;  // 0–1, higher = more likely RB1 gets bottled up
  reasoning: string;
}

export interface PythiaGameSheet {
  gameId: string;

  wrCbMatchups: WrCbMatchups;

  wrCbArchetypeMismatch: WrCbArchetypeMismatch;

  redZoneEdge: RedZoneEdge;

  specialTeamsVolatility: SpecialTeamsVolatility;

  wrCbArchetypeMatchups: {
    home: import("./game").WrCbArchetypeEdge;
    away: import("./game").WrCbArchetypeEdge;
  };

  passRushDeceptionProtectionMismatch: {
    home: import("./game").PassRushDeceptionProtectionEdge;
    away: import("./game").PassRushDeceptionProtectionEdge;
  };

  schemeStressors: {
    home: import("./game").SchemeStressorsEdge;
    away: import("./game").SchemeStressorsEdge;
  };

  redZoneFinishing: {
    home: import("./game").RedZoneFinishingEdge;
    away: import("./game").RedZoneFinishingEdge;
  };

  clockControlPace: {
    home: import("./game").ClockControlPaceEdge;
    away: import("./game").ClockControlPaceEdge;
  };

  trenches: {
    home: {
      olPass: AdvantageScore;
      olRun: AdvantageScore;
    };
    away: {
      olPass: AdvantageScore;
      olRun: AdvantageScore;
    };
  };

  te: {
    home: MatchupScore | null;
    away: MatchupScore | null;
  };

  rb: {
    home: RbOutlook;
    away: RbOutlook;
  };

  scheme: SchemeMatchups;

  refs: RefMatchups;

  explosives: ExplosiveMatchups;

  volatility: VolatilityMatchups;

  gameState: GameStateMatchups;

  weatherMatchups: WeatherMatchups;

  momentumMatchups: MomentumMatchups;

  passRushMatchups: PassRushMatchups;

  macro: {
    paceEdge: number;       // -1 to +1, positive = better for home
    weatherImpact: number;  // -1 to +1, positive = helps passing/offense
    refImpact: number;      // -1 to +1, positive = helps home
    schemeEdgeHome: number; // -1 to +1, positive = scheme favors home offense
  };

  upset: UpsetRisk;

  spreadEdge: SpreadEdge;

  commentary: PythiaCommentary;
}
