import { describe, it, expect } from "vitest";
import { describeEdge, buildFactorCommentary } from "../src/metrics/factorCommentary";
import type { UpsetRiskFactors } from "../src/types/sheet";

describe("factorCommentary", () => {
  describe("describeEdge", () => {
    it("should return strongDog for edge >= 0.35", () => {
      expect(describeEdge(0.35)).toBe("strongDog");
      expect(describeEdge(0.5)).toBe("strongDog");
      expect(describeEdge(1.0)).toBe("strongDog");
    });

    it("should return mildDog for edge >= 0.10 and < 0.35", () => {
      expect(describeEdge(0.10)).toBe("mildDog");
      expect(describeEdge(0.20)).toBe("mildDog");
      expect(describeEdge(0.34)).toBe("mildDog");
    });

    it("should return neutral for edge between -0.10 and 0.10 (exclusive of boundaries)", () => {
      expect(describeEdge(0.0)).toBe("neutral");
      expect(describeEdge(0.05)).toBe("neutral");
      expect(describeEdge(-0.05)).toBe("neutral");
      expect(describeEdge(0.09)).toBe("neutral");
      expect(describeEdge(-0.09)).toBe("neutral");
    });

    it("should return mildFav for edge <= -0.10 and > -0.35", () => {
      expect(describeEdge(-0.10)).toBe("mildFav");
      expect(describeEdge(-0.20)).toBe("mildFav");
      expect(describeEdge(-0.34)).toBe("mildFav");
    });

    it("should return strongFav for edge <= -0.35", () => {
      expect(describeEdge(-0.35)).toBe("strongFav");
      expect(describeEdge(-0.5)).toBe("strongFav");
      expect(describeEdge(-1.0)).toBe("strongFav");
    });
  });

  describe("buildFactorCommentary", () => {
    it("should build commentary with correct tilts for all factors", () => {
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: 0.4,      // strongDog
        explosiveEdgeForDog: 0.15,    // mildDog
        schemeEdgeForDog: 0.0,        // neutral
        volatilityEdgeForDog: -0.15,  // mildFav
        refTiltForDog: -0.4,          // strongFav
        weatherEdgeForDog: 0.25,      // mildDog
        rbEdgeForDog: -0.05,          // neutral
        wrCbEdgeForDog: 0.5,          // strongDog
        gameStateEdgeForDog: -0.3,    // mildFav
        momentumEdgeForDog: 0.1,      // mildDog
        passRushEdgeForDog: -0.6,     // strongFav
      };

      const commentary = buildFactorCommentary(factors);

      expect(commentary.trenches.tilt).toBe("strongDog");
      expect(commentary.trenches.text).toBe("Trench play: OL/DL matchup quality");

      expect(commentary.explosive.tilt).toBe("mildDog");
      expect(commentary.explosive.text).toBe("Explosive plays: big-play upside");

      expect(commentary.scheme.tilt).toBe("neutral");
      expect(commentary.scheme.text).toBe("Scheme matchup: offensive/defensive fit");

      expect(commentary.volatility.tilt).toBe("mildFav");
      expect(commentary.volatility.text).toBe("Volatility: chaos and variance");

      expect(commentary.refs.tilt).toBe("strongFav");
      expect(commentary.refs.text).toBe("Referee crew: flag tendency and bias");

      expect(commentary.weather.tilt).toBe("mildDog");
      expect(commentary.weather.text).toBe("Weather conditions: impact on playstyle");

      expect(commentary.rb.tilt).toBe("neutral");
      expect(commentary.rb.text).toBe("RB outlook: ground game environment");

      expect(commentary.wrCb.tilt).toBe("strongDog");
      expect(commentary.wrCb.text).toBe("WR/CB matchups: receiving corps vs coverage");

      expect(commentary.gameState.tilt).toBe("mildFav");
      expect(commentary.gameState.text).toBe("Game script: expected flow and pace");

      expect(commentary.momentum.tilt).toBe("mildDog");
      expect(commentary.momentum.text).toBe("Momentum: form and pressure handling");

      expect(commentary.passRush.tilt).toBe("strongFav");
      expect(commentary.passRush.text).toBe("Pass rush vs protection: comfort in the pocket");
    });

    it("should handle all neutral factors", () => {
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: 0.0,
        explosiveEdgeForDog: 0.0,
        schemeEdgeForDog: 0.0,
        volatilityEdgeForDog: 0.0,
        refTiltForDog: 0.0,
        weatherEdgeForDog: 0.0,
        rbEdgeForDog: 0.0,
        wrCbEdgeForDog: 0.0,
        gameStateEdgeForDog: 0.0,
        momentumEdgeForDog: 0.0,
        passRushEdgeForDog: 0.0,
      };

      const commentary = buildFactorCommentary(factors);

      expect(commentary.trenches.tilt).toBe("neutral");
      expect(commentary.explosive.tilt).toBe("neutral");
      expect(commentary.scheme.tilt).toBe("neutral");
      expect(commentary.volatility.tilt).toBe("neutral");
      expect(commentary.refs.tilt).toBe("neutral");
      expect(commentary.weather.tilt).toBe("neutral");
      expect(commentary.rb.tilt).toBe("neutral");
      expect(commentary.wrCb.tilt).toBe("neutral");
      expect(commentary.gameState.tilt).toBe("neutral");
      expect(commentary.momentum.tilt).toBe("neutral");
      expect(commentary.passRush.tilt).toBe("neutral");
    });

    it("should handle extreme values", () => {
      const factors: UpsetRiskFactors = {
        trenchesEdgeForDog: 1.0,
        explosiveEdgeForDog: -1.0,
        schemeEdgeForDog: 0.99,
        volatilityEdgeForDog: -0.99,
        refTiltForDog: 0.5,
        weatherEdgeForDog: -0.5,
        rbEdgeForDog: 0.35,
        wrCbEdgeForDog: -0.35,
        gameStateEdgeForDog: 0.8,
        momentumEdgeForDog: -0.8,
        passRushEdgeForDog: 0.1,
      };

      const commentary = buildFactorCommentary(factors);

      expect(commentary.trenches.tilt).toBe("strongDog");
      expect(commentary.explosive.tilt).toBe("strongFav");
      expect(commentary.scheme.tilt).toBe("strongDog");
      expect(commentary.volatility.tilt).toBe("strongFav");
      expect(commentary.refs.tilt).toBe("strongDog");
      expect(commentary.weather.tilt).toBe("strongFav");
      expect(commentary.rb.tilt).toBe("strongDog");
      expect(commentary.wrCb.tilt).toBe("strongFav");
      expect(commentary.gameState.tilt).toBe("strongDog");
      expect(commentary.momentum.tilt).toBe("strongFav");
      expect(commentary.passRush.tilt).toBe("mildDog");
    });
  });
});
