import type {
  ReceiverInput,
  RunnerInput,
  OffensiveLineInput,
  FrontSevenInput,
  CornerInput,
  QuarterbackInput,
} from "./players";
import type { OffenseScheme, CoverageScheme, FrontStyle } from "./schemes";

export type WRArchetype = "speedster" | "big-body" | "route-technician";
export type CBArchetype = "press-man" | "off-zone" | "match-quarters" | "handy-press" | "small-corner";

// New archetype types for detailed WR/CB matchup analysis
export type ReceiverArchetype =
  | "bigBodyX"        // Metcalf / Higgins type
  | "speedZ"          // vertical burner
  | "slotQuick"       // shifty short-area killer
  | "possession"      // chain-mover, strong hands
  | "fieldStretcher"  // pure deep threat
  | "gadget";         // motion / screens / jet stuff

export type CornerArchetype =
  | "pressBoundary"   // big, physical, jams at LOS
  | "offZone"         // eyes on QB, off coverage, pattern match
  | "slotNickel"      // quick, COD, slot specialist
  | "matchMan"        // mirror man, travels with WR1
  | "safetyHybrid";   // big coverage/safety hybrid

export interface ReceiverTraits {
  size: number;                  // 0–1, BMI / frame / catch radius
  speed: number;                 // 0–1, vertical speed
  shortAreaQuickness: number;    // 0–1, COD / release quicks
  routeCraft: number;            // 0–1, ability to separate with routes
  contestedCatch: number;        // 0–1
  yak: number;                   // 0–1, tackle-breaking + acceleration
}

export interface CornerTraits {
  size: number;                  // 0–1
  speed: number;                 // 0–1
  physicality: number;           // 0–1, press / jam / tackling
  shortAreaQuickness: number;    // 0–1
  ballSkills: number;            // 0–1, INTs / PBUs
  zoneInstincts: number;         // 0–1, pattern match, eyes on QB
}

export interface OffenseExplosivesProfile {
  wrExplosiveness: number;   // 0–1
  rbExplosiveness: number;   // 0–1
  qbAggressiveness: number;  // 0–1
  schemeVerticality: number; // 0–1
}

export interface DefenseExplosivesProfile {
  explosivePassAllowed: number; // 0–1
  explosiveRunAllowed: number;  // 0–1
  bustRate: number;             // 0–1
  tackleReliability: number;    // 0–1
}

export interface OffenseVolatilityProfile {
  aggression: number;        // 0–1 (1 = constantly pushing windows/hero ball)
  mistakeProneness: number;  // 0–1 (1 = lots of turnover-worthy plays)
  sackSensitivity: number;   // 0–1 (1 = holds ball / drifts / takes sacks)
  ballSecurity: number;      // 0–1 (1 = excellent ball security, fewer fumbles)
}

export interface DefenseVolatilityProfile {
  pressureRate: number;      // 0–1 (1 = constant pressure, hits on QB)
  havocRate: number;         // 0–1 (1 = TFLs, FFs, batted balls, chaos)
  ballHawkRate: number;      // 0–1 (1 = lots of INTs / FF / FR)
  tacklingVariance: number;  // 0–1 (1 = high variance, missed tackles → swingy plays)
}

export interface TeamScriptProfile {
  runLean: number;            // 0–1 (0 = pure pass, 1 = pure run)
  pace: number;               // 0–1 (1 = very fast tempo, more plays)
  protectLeadTendency: number; // 0–1 (1 = strongly shifts to run/conservative when ahead)
  comebackTendency: number;    // 0–1 (1 = aggressively pushes when behind)
}

export interface ReceiverProfile {
  /**
   * How "primary" this WR is in the offense.
   * 0 = rotational guy, 1 = alpha WR1.
   */
  alphaLevel: number; // 0 to 1

  /**
   * Physical size / catch radius.
   * 0 = small, 1 = very big / box-out specialist.
   */
  size: number; // 0 to 1

  /**
   * Long speed / vertical threat.
   * 0 = slow, 1 = burner.
   */
  speed: number; // 0 to 1

  /**
   * Ability to separate via routes / suddenness.
   */
  separation: number; // 0 to 1

  /**
   * Contested-catch skill at the catch point.
   */
  contestedCatch: number; // 0 to 1

  /**
   * Fraction of snaps in the slot vs outside.
   * 0 = pure outside, 1 = pure slot.
   */
  slotRate: number; // 0 to 1
}

export interface CornerProfile {
  /**
   * Overall coverage grade / reliability.
   */
  coverageGrade: number; // 0 to 1

  /**
   * Physical size / ability to match big bodies.
   */
  size: number; // 0 to 1

  /**
   * Long speed / ability to carry vertical routes.
   */
  speed: number; // 0 to 1

  /**
   * Press-man skill at the line.
   */
  press: number; // 0 to 1

  /**
   * Zone awareness / pattern-match intelligence.
   */
  zone: number; // 0 to 1

  /**
   * Ball skills: tracking, hands, play at catch point.
   */
  ballSkills: number; // 0 to 1

  /**
   * Physicality / willingness to challenge at catch and in routes.
   */
  physicality: number; // 0 to 1

  /**
   * Slot coverage usage.
   * 0 = outside-only, 1 = almost always slot.
   */
  slotRate: number; // 0 to 1
}

export interface ReceiverRoom {
  wr1: ReceiverProfile;
  wr2?: ReceiverProfile;
  slot?: ReceiverProfile;
}

export interface CornerRoom {
  cb1: CornerProfile;
  cb2?: CornerProfile;
  slot?: CornerProfile;
}

// New detailed receiver/corner profile types for archetype matchup analysis
export interface DetailedReceiverProfile {
  id: string;
  name: string;
  archetype: ReceiverArchetype;
  primaryAlignment: "boundary" | "slot" | "field" | "mixed";
  traits: ReceiverTraits;
  targetShareWeight: number; // 0–1, sum to ~1 across room
}

export interface DetailedCornerProfile {
  id: string;
  name: string;
  archetype: CornerArchetype;
  primaryAlignment: "boundary" | "slot" | "field" | "travel";
  traits: CornerTraits;
  snapShareWeight: number; // 0–1, sum to ~1 across room
}

export interface CoverageTendencies {
  manRate: number;        // 0–1
  zoneRate: number;       // 0–1 (manRate + zoneRate ≈ 1)
  pressRate: number;      // 0–1 (on downs where man / press possible)
  cloudSideBias?: "left" | "right" | "balanced"; // optional
}

export interface WrCbArchetypeInputForSide {
  receivers: DetailedReceiverProfile[];
  corners: DetailedCornerProfile[];
  coverage: CoverageTendencies;
  // Optional contextual knobs
  passProtectionReliability?: number; // 0–1, more time to throw amplifies mismatch
  blitzRate?: number;                 // 0–1, high blitz can stress weak CBs
}

export interface WrCbArchetypeEdge {
  edgeScore: number; // normalized [-1, 1], offense perspective
  primaryExploitableMatchups: string[]; // "WR1 (bigBodyX) vs CB2 (offZone)"
  primaryLockdownRisks: string[];       // "WR2 (slotQuick) vs CB1 (slotNickel)"
}

// Pass rush deception vs protection mismatch types
export interface DefensivePassRushDeceptionProfile {
  // How much of the package is built around confusing the protection picture vs just winning 1v1
  deceptionComplexity: number; // 0–1

  // How often we see these specific tools:
  stuntTwistRate: number;        // 0–1
  simulatedPressureRate: number; // 0–1 (creepers, drop a DL, bring LB/NB)
  mugLookRate: number;           // 0–1 (double A-gap, sugar looks)
  disguiseFrequency: number;     // 0–1 (post-snap rotation of pressure source)
  frontMultiplicity: number;     // 0–1 (variety of fronts: odd, even, mint, tite, etc.)
  blitzRate: number;             // 0–1 (overall extra rushers)

  // Execution quality of all that chaos:
  deceptionExecutionQuality: number; // 0–1 (do they actually get home or just burn themselves?)
}

export interface OffensiveLineProtectionProfile {
  // Baseline pass pro quality (captures raw talent and cohesion)
  basePassProtectionGrade: number; // 0–1; can be derived from existing "trenches" stuff

  // How well they handle different types of stress:
  stuntPickupGrade: number;        // 0–1 (communication on T-E, E-T, games)
  simulatedPressureHandling: number; // 0–1
  blitzPickupGrade: number;        // 0–1 (seeing and fitting extra rushers)
  mugLookHandling: number;         // 0–1
  frontMultiplicityComfort: number; // 0–1 (5-down, odd, mint, etc.)

  // Structural intelligence:
  communicationGrade: number;      // 0–1 (center QB, OL calls)
  protectionRuleFlexibility: number; // 0–1 (can they change rules/IDs cleanly?)
}

export interface PassProContextForSide {
  qbVsPressureExperience: number; // 0–1 (seen it all vs green)
  qbHotRouteMastery: number;      // 0–1 (can fix with his brain / sight adjustments)
  ocPressurePlanQuality: number;  // 0–1 (built-in answers: screens, quick game, max pro, etc.)
  tempoOffense: number;           // 0–1 (higher tempo punishes complex disguise)
  crowdNoiseAgainstOffense: number; // 0–1 (0 = quiet, 1 = deafening; hurts communication)
}

export interface PassRushDeceptionProtectionInputForSide {
  defenseDeception: DefensivePassRushDeceptionProfile;
  offenseProtection: OffensiveLineProtectionProfile;
  context: PassProContextForSide;
}

export interface PassRushDeceptionProtectionEdge {
  edgeScore: number;  // [-1, 1], offense perspective (positive = offense advantage)
  primaryAdvantages: string[]; // human-readable bullet reasons
  primaryRisks: string[];      // human-readable bullet reasons
}

// ============================================================================
// Red Zone Finishing: Offensive RZ Ability vs Defensive RZ Resistance
// ============================================================================

export interface RedZoneOffenseProfile {
  runPush: number;          // 0 to 1; ability to generate push in short yardage
  condensedWrValue: number; // 0 to 1; WRs that thrive in tight spaces (big-slot, contested, TE-heavy)
  teUtility: number;        // 0 to 1; TE reliability in RZ
  discipline: number;       // 0 to 1; penalty risk inside the 20 (inverted; higher = more disciplined)
}

export interface RedZoneDefenseProfile {
  gapIntegrity: number;     // 0 to 1; prevents run push
  rzPassContest: number;    // 0 to 1; CB/S ability to contest RZ throws
  compressionSkill: number; // 0 to 1; DBs/LBs getting tighter in space
  stopRate: number;         // 0 to 1; tendency to force FGs over TDs
}

// ============================================================================
// Special Teams Volatility: Chaos potential that widens outcome distribution
// ============================================================================

export interface SpecialTeamsProfile {
  returnThreat: number;        // 0–1: ability to generate long returns / TDs
  returnLiability: number;     // 0–1: risk of giving up big returns (higher = worse)
  kickerStability: number;     // 0–1: FG/XP reliability, snap/hold ops
  punterStability: number;     // 0–1: punt consistency, snap ops
  blockAndMuffRisk: number;    // 0–1: likelihood of blocks/muffs/botched ops (higher = more chaos)
  coverageDiscipline: number;  // 0–1: lane integrity, avoiding flags and breakdowns
}

export interface RedZoneContextForSide {
  kickerReliability: number;        // 0–1 (0 = disaster, 1 = automatic)
  fourthDownAggressiveness: number; // 0–1 (Staley = 1, coward punt guy = 0)
  crowdNoiseAgainstOffense: number; // 0–1 (communication in RZ, false starts)
  weatherKickingImpact: number;     // 0–1 (0 = perfect, 1 = terrible for kicks)
}

export interface RedZoneFinishingInputForSide {
  offenseRz: RedZoneOffenseProfile;
  defenseRz: RedZoneDefenseProfile;
  context: RedZoneContextForSide;
}

export interface RedZoneFinishingEdge {
  edgeScore: number;           // [-1, 1], offense perspective
  primaryAdvantages: string[]; // bullets describing why O has edge
  primaryRisks: string[];      // bullets describing why D may clamp
}

// ============================================================================
// Clock Control & Pace Distortion: Tempo Control and Game Flow
// ============================================================================

export interface OffensivePaceProfile {
  // Baseline identity
  baselineTempo: number;         // 0–1 (0 = grind/huddle, 1 = hyper-tempo)
  tempoFlexibility: number;      // 0–1 (can they credibly play both fast/slow?)
  runRateNeutral: number;        // 0–1 (neutral-script run rate)
  earlyDownSuccessRate: number;  // 0–1 (staying ahead of the sticks)

  // With lead (4-minute offense)
  runRateWhenLeading: number;       // 0–1
  fourMinuteOffenseEffectiveness: number; // 0–1 (can they bleed clock, convert, finish)
  explosiveRateWhenLeading: number; // 0–1 (keep scoring while bleeding clock vs stalling)

  // When trailing (2-minute / comeback)
  passRateWhenTrailing: number;           // 0–1
  twoMinuteOffenseEffectiveness: number;  // 0–1 (hurry-up, sideline usage, clock mgmt)
  comebackExplosivePassRate: number;      // 0–1 (ability to chunk downfield)

  // Drive control
  thirdDownConversionRate: number; // 0–1
  averageDriveLengthPlays: number; // normalized 0–1 (short to long drives)

  // Sloppiness
  penaltyRatePaceSituations: number; // 0–1 (false starts, formation penalties when changing tempo)
}

export interface DefensivePaceProfile {
  // Conditioning / depth / sub integrity
  conditioningIndex: number;      // 0–1 (0 = gasses easily, 1 = rock solid)
  depthQualityFrontSeven: number; // 0–1
  depthQualitySecondary: number;  // 0–1
  substitutionReliability: number;// 0–1 (getting right packages on/off vs tempo)

  // Versus slow bleed / long drives
  longDriveSuccessRateAllowed: number; // 0–1 (offense success on 10+ play drives)
  fourMinuteDefenseQuality: number;    // 0–1 (can they get off field when O wants to bleed?)

  // Versus pace / tempo
  vsTempoVulnerability: number;        // 0–1 (weaker vs fast pace)
  bustRateVsTempo: number;             // 0–1 (assignment errors vs no-huddle)
  explosiveAllowedVsTempo: number;     // 0–1

  // Versus comeback scripts
  preventDefenseQuality: number;       // 0–1 (late-game prevent competence)
  twoMinuteDefenseQuality: number;     // 0–1 (end-of-half/game execution)
}

export interface ClockControlContextForSide {
  spreadFavorite: boolean;        // is this offense the market favorite?
  spreadMagnitude: number;        // normalized 0–1 (how big a fav/dog)
  totalPointsExpectation: number; // normalized 0–1 (low total vs shootout)

  homeOffense: boolean;          // true if this side is the home offense
  crowdNoiseAgainstOffense: number; // 0–1 (hurts tempo/change at LOS)
}

export interface ClockControlPaceInputForSide {
  offensePace: OffensivePaceProfile;
  defensePace: DefensivePaceProfile;
  context: ClockControlContextForSide;
}

export interface ClockControlPaceEdge {
  edgeScore: number;            // [-1, 1], offense perspective
  primaryAdvantages: string[];  // bullets (how they can impose pace/clock)
  primaryRisks: string[];       // bullets (how opponent/structure can prevent that)
}

// ============================================================================
// Scheme Stressors: Offensive Scheme vs Defensive Vulnerability
// ============================================================================

export type BaseRunConceptFamily = "zone" | "gap" | "option" | "mixed";
export type BasePassConceptFamily = "spreadQuick" | "airRaid" | "proStyle" | "verticalShot" | "mixed";

export interface OffensiveSchemeProfile {
  // High-level concept families:
  baseRunConcept: BaseRunConceptFamily;
  basePassConcept: BasePassConceptFamily;

  // Tempo & complexity:
  tempoFrequency: number;           // 0–1 (how often do they go no-huddle / hurry-up?)
  huddleVsNoHuddleRatio: number;    // 0 = all no-huddle, 1 = all huddle
  rpoUsage: number;                 // 0–1 (how much do they threaten RPOs?)
  playActionRate: number;           // 0–1 (frequency of PA passes)

  // Pre-snap stress:
  motionUsage: number;              // 0–1 (shift, fly, orbit, jet)
  formationVariety: number;         // 0–1 (lots of different looks vs same look every snap)
  formationWidth: number;           // 0–1 (0 = heavy/tight, 1 = spread/wide)

  // Execution quality & creativity:
  schemeCreativity: number;         // 0–1 (vanilla vs innovative)
  executionDiscipline: number;      // 0–1 (clean or lots of false starts, busts, etc.)

  // Personnel grouping tendency:
  heavyPersonnelRate: number;       // 0–1 (21, 22, 13 personnel)
  lightPersonnelRate: number;       // 0–1 (10, 11, empty)
}

export interface DefensiveSchemeStressorVulnerabilityProfile {
  // How much does this defense struggle with each stressor?
  // All 0–1, where 1 = very vulnerable / gets burned by this often.

  vsTempoVulnerability: number;           // 0–1 (substitution errors, fatigue, confusion)
  vsRpoVulnerability: number;             // 0–1 (eyes in backfield, run fits vs pass drops)
  vsPlayActionVulnerability: number;      // 0–1 (LBs bite, safeties creep, etc.)
  vsMotionVulnerability: number;          // 0–1 (communication busts, ID issues)
  vsFormationVarietyVulnerability: number; // 0–1 (disguise recognition, pre-snap adjustments)
  vsWideFormationsVulnerability: number;  // 0–1 (space defenders can't cover, leverage issues)

  // Structural weaknesses:
  vsHeavyPersonnelVulnerability: number;  // 0–1 (can't stop power run, outmanned in box)
  vsLightPersonnelVulnerability: number;  // 0–1 (nickels/dimes exposed in space)
  vsCreativeSchemeVulnerability: number;  // 0–1 (exotic plays, trick plays, misdirection)

  // Adaptability:
  structuralAdaptability: number;         // 0–1 (DC's ability to adjust, variety of fronts/coverages)
  gameplanQuality: number;                // 0–1 (how well-prepped are they typically?)
  communicationGrade: number;             // 0–1 (do they talk well pre-snap, make checks?)
  disciplineGrade: number;                // 0–1 (alignments, assignments, gap integrity)
}

export interface SchemeStressorsInputForSide {
  offensiveScheme: OffensiveSchemeProfile;
  defensiveVulnerability: DefensiveSchemeStressorVulnerabilityProfile;
}

export interface SchemeStressorsEdge {
  edgeScore: number; // [-1, 1], offense perspective
  primaryStressors: string[];    // which offensive features stress the defense
  primaryComfortZones: string[]; // which defensive strengths neutralize the offense
}

export interface GameContextInput {
  spread: number;      // favorite - underdog, in points (e.g. -6.5 means favorite by 6.5)
  totalPoints: number; // expected combined total (e.g. Vegas total)
}

export interface TeamPenaltyProfile {
  discipline: number;        // 0–1 (1 = very disciplined, fewer flags)
  dbPhysicality: number;     // 0–1 (1 = very handsy/physical DBs)
  olHoldingTendency: number; // 0–1 (1 = more likely to hold)
  passRushViolence: number;  // 0–1 (1 = more roughing / late hits risk)
}

export interface RefCrewProfile {
  overallFlagRate: number;     // 0–1 (1 = very flag-happy)
  dpiBias: number;             // 0–1 (1 = calls DPI often)
  defHoldBias: number;         // 0–1 (1 = calls DEF holding/contact often)
  offHoldBias: number;         // 0–1 (1 = calls OFF holding often)
  roughnessStrictness: number; // 0–1 (1 = very strict on roughness / late hits)
  homeBias: number;            // -1 to +1 (negative = leans road, positive = leans home)
}

export interface PaceStats {
  playsPerGame: number;
  secondsPerSnap: number;
}

export interface OffenseInput {
  qb: QuarterbackInput;
  wr1: ReceiverInput;
  wr2: ReceiverInput;
  slot: ReceiverInput | null;
  te1: ReceiverInput | null;
  rb1: RunnerInput;

  ol: OffensiveLineInput;

  wrRoomGrade: number;        // 0–1, overall WR room talent/depth
  wrArchetypes: WRArchetype[]; // Archetypes of WR room

  scheme: OffenseScheme;
  pace: PaceStats;
  explosives: OffenseExplosivesProfile;
  volatility: OffenseVolatilityProfile;
  script: TeamScriptProfile;
}

export interface DefenseInput {
  cb1: CornerInput;
  cb2: CornerInput;
  slotCb: CornerInput | null;

  front: FrontSevenInput;

  teCoverageGrade: number; // 0–1, how good this defense is at covering TEs

  cbRoomGrade: number;        // 0–1, overall CB room talent/depth
  cbArchetypes: CBArchetype[]; // Archetypes of CB room

  coverageScheme: CoverageScheme;
  frontStyle: FrontStyle;
  explosives: DefenseExplosivesProfile;
  volatility: DefenseVolatilityProfile;
}

export interface GameRefsInput {
  crew: RefCrewProfile;
}

export interface MomentumInput {
  /**
   * Recent form / vibes: -1 cold, 0 neutral, +1 hot.
   * This should aggregate recent point differential, cover rate, etc.
   */
  momentumForm: number; // -1 to 1

  /**
   * How well this team handles pressure in tight / big games.
   * 0 = crumbles, 1 = thrives.
   */
  pressureHandling: number; // 0 to 1

  /**
   * Tendency to blow leads, lose composure, or collapse late.
   * 0 = rock solid, 1 = meltdown-prone.
   */
  collapseRisk: number; // 0 to 1

  /**
   * Slow start risk – especially damaging for favorites expected to lead.
   * 0 = comes out sharp, 1 = sleepwalks early often.
   */
  slowStartRisk: number; // 0 to 1
}

export type PrecipitationType = 'none' | 'rain' | 'snow';

export type FieldType = 'grass' | 'turf' | 'dome';

export interface PassRushUnit {
  /**
   * Edge rush win profile: ability to beat tackles around the arc or with power.
   * 0 = no threat off edge, 1 = elite edge rush.
   */
  edgeRushThreat: number; // 0 to 1

  /**
   * Interior rush win profile: ability to push the pocket or win inside.
   * 0 = no interior pressure, 1 = elite interior rush.
   */
  interiorRushThreat: number; // 0 to 1

  /**
   * How often this defense brings extra rushers.
   * 0 = rarely blitzes, 1 = constant blitz pressure.
   */
  blitzRate: number; // 0 to 1

  /**
   * How effective and well-designed the blitzes are when used.
   * 0 = easily picked up / predictable, 1 = very effective and confusing.
   */
  blitzEffectiveness: number; // 0 to 1

  /**
   * How well this front uses stunts, games, and movement to create mismatches.
   * 0 = static, 1 = very creative / complex.
   */
  stuntComplexity: number; // 0 to 1

  /**
   * Rush lane discipline and containment.
   * 0 = wild / lose contain often, 1 = very disciplined.
   * High discipline is better against scrambling QBs but may reduce chaos.
   */
  rushDiscipline: number; // 0 to 1
}

export interface PassProtectionUnit {
  /**
   * Tackle pass block quality vs edge rushers.
   * 0 = turnstiles, 1 = elite bookends.
   */
  tacklePassBlock: number; // 0 to 1

  /**
   * Guard/center pass block quality vs interior rush.
   * 0 = leaky interior, 1 = rock solid inside.
   */
  interiorPassBlock: number; // 0 to 1

  /**
   * RB/TE pass protection and chip help.
   * 0 = liability, 1 = excellent secondary protection.
   */
  rbTePassPro: number; // 0 to 1

  /**
   * How much the offense leans on quick-game concepts to neutralize rush.
   * 0 = slow-developing, 1 = very quick-strike oriented.
   */
  quickGameUsage: number; // 0 to 1

  /**
   * How often the offense uses max protect / extra blockers in key spots.
   * 0 = almost never, 1 = frequently.
   */
  maxProtectUsage: number; // 0 to 1

  /**
   * QB's ability to handle pressure: processing, pocket movement, sack avoidance.
   * 0 = panics and takes sacks, 1 = handles pressure extremely well.
   */
  qbPressureHandling: number; // 0 to 1
}

export interface WeatherInput {
  temperatureF: number;           // e.g. 0–100
  windMph: number;                // sustained wind
  windGustMph?: number | null;    // optional gusts
  precipitationType: PrecipitationType;
  precipitationIntensity: number; // 0–1 (0 = dry, 1 = heavy)
  fieldType: FieldType;
}

export interface GameConditionsInput {
  temperature: number;   // degrees F or C, unit-agnostic
  windSpeed: number;     // e.g. mph
  precipitation: boolean;
}

export type Surface = "turf" | "grass";

export interface VenueInput {
  name: string;
  surface: Surface;
}

export interface TeamInput {
  teamId: string;
  name: string;
  offense: OffenseInput;
  defense: DefenseInput;
  penalties: TeamPenaltyProfile;
  momentum: MomentumInput;
  receivers: ReceiverRoom;
  corners: CornerRoom;
  passRush: PassRushUnit;
  passProtection: PassProtectionUnit;
}

export interface GameInput {
  gameId: string;
  homeTeam: TeamInput;
  awayTeam: TeamInput;
  venue: VenueInput;
  refs: GameRefsInput;
  conditions: GameConditionsInput;
  context: GameContextInput;
  weather: WeatherInput;
}
