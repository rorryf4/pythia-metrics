export type ReceiverArchetype =
  | "alpha-big"
  | "shifty-yac"
  | "burner"
  | "possession"
  | "slot-specialist";

// New WR archetypes for WR/CB mismatch analysis
export type WRArchetype =
  | "speedster"         // Tyreek Hill
  | "technician"        // Keenan Allen
  | "bully"             // DK Metcalf
  | "slot-burner"       // Tyler Lockett
  | "contested"         // Mike Williams
  | "big-slot"          // Amon-Ra St. Brown
  | "deep-specialist";  // DeSean Jackson

export interface ReceiverInput {
  name: string;
  archetype: ReceiverArchetype;
  winRate: number;    // vs man coverage, 0–1
  separation: number; // average separation in yards or normalized 0–1
  explosive: number;  // explosive play rate, 0–1
}

export interface RunnerInput {
  name: string;
  visionGrade: number;   // 0–1
  powerGrade: number;    // 0–1
  explosiveness: number; // 0–1
}

export type CornerArchetype =
  | "press-physical"
  | "off-zone"
  | "shadow"
  | "slot"
  | "ballhawk";

// New CB archetypes for WR/CB mismatch analysis
export type CBArchetype =
  | "press-man"        // Sauce Gardner
  | "off-man"          // Diggs
  | "match-zone"       // Fangio-style corners
  | "bail-deep"        // cover-3 style
  | "slot-shadow"      // nickel quick guys
  | "physical-zone";   // big-bodied zone DBs

export interface CornerInput {
  name: string;
  archetype: CornerArchetype;
  manCoverageGrade: number;   // 0–1
  zoneCoverageGrade: number;  // 0–1
  penaltyRate: number;        // 0–1, higher = more flags
}

export interface OffensiveLineInput {
  passBlockGrade: number; // 0–1
  runBlockGrade: number;  // 0–1
}

export interface FrontSevenInput {
  passRushGrade: number;     // 0–1, pass rush strength
  runDefenseGrade: number;   // 0–1, raw run defense strength
  runFitDiscipline: number;  // 0–1, how well the front seven maintains gap integrity vs the run
}

export type QuarterbackArchetype =
  | "gunslinger"
  | "game-manager"
  | "dual-threat"
  | "field-general"
  | "volatile-playmaker";

export interface QuarterbackInput {
  name: string;
  archetype: QuarterbackArchetype;
  aggression: number;      // 0–1
  scrambleAbility: number; // 0–1
  turnoverRisk: number;    // 0–1
  sackAvoidance: number;   // 0–1
  deepAccuracy: number;    // 0–1
}
