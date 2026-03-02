module.exports = [
"[project]/apps/web/.next-internal/server/app/api/pythia/football/game/[id]/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[project]/apps/web/lib/pythia/football/schedule.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STUB_FOOTBALL_SCHEDULE",
    ()=>STUB_FOOTBALL_SCHEDULE,
    "getGameById",
    ()=>getGameById,
    "getGamesByDate",
    ()=>getGamesByDate
]);
const STUB_FOOTBALL_SCHEDULE = [
    {
        id: "nfl-2025-w1-chiefs-ravens",
        date: "2025-09-07",
        kickoff: "2025-09-07T20:20:00Z",
        homeTeamId: "chiefs",
        awayTeamId: "ravens",
        favoriteTeamId: "chiefs",
        spread: -3.5,
        total: 51.5,
        league: "nfl"
    },
    {
        id: "nfl-2025-w1-lions-rams",
        date: "2025-09-07",
        kickoff: "2025-09-07T17:00:00Z",
        homeTeamId: "lions",
        awayTeamId: "rams",
        favoriteTeamId: "lions",
        spread: -7.5,
        total: 48.5,
        league: "nfl"
    },
    {
        id: "nfl-2025-w1-eagles-cowboys",
        date: "2025-09-08",
        kickoff: "2025-09-08T20:15:00Z",
        homeTeamId: "cowboys",
        awayTeamId: "eagles",
        favoriteTeamId: "eagles",
        spread: -2.5,
        total: 47.5,
        league: "nfl"
    },
    {
        id: "nfl-2025-w1-panthers-saints",
        date: "2025-09-08",
        kickoff: "2025-09-08T13:00:00Z",
        homeTeamId: "saints",
        awayTeamId: "panthers",
        favoriteTeamId: "saints",
        spread: -6.5,
        total: 42.5,
        league: "nfl"
    },
    {
        id: "nfl-2025-w1-dolphins-bills",
        date: "2025-09-08",
        kickoff: "2025-09-08T13:00:00Z",
        homeTeamId: "bills",
        awayTeamId: "dolphins",
        favoriteTeamId: "bills",
        spread: -4.5,
        total: 49.5,
        league: "nfl"
    },
    {
        id: "cfb-2025-w1-alabama-fsu",
        date: "2025-08-30",
        kickoff: "2025-08-30T19:30:00Z",
        homeTeamId: "alabama",
        awayTeamId: "fsu",
        favoriteTeamId: "alabama",
        spread: -13.5,
        total: 58.5,
        league: "cfb"
    },
    {
        id: "cfb-2025-w1-ohio-st-oregon",
        date: "2025-08-30",
        kickoff: "2025-08-30T15:30:00Z",
        homeTeamId: "ohio-st",
        awayTeamId: "oregon",
        favoriteTeamId: "ohio-st",
        spread: -5.5,
        total: 55.5,
        league: "cfb"
    },
    {
        id: "cfb-2025-w1-georgia-clemson",
        date: "2025-08-31",
        kickoff: "2025-08-31T12:00:00Z",
        homeTeamId: "georgia",
        awayTeamId: "clemson",
        favoriteTeamId: "georgia",
        spread: -10.5,
        total: 52.5,
        league: "cfb"
    }
];
function getGamesByDate(date) {
    return STUB_FOOTBALL_SCHEDULE.filter((game)=>game.date === date);
}
function getGameById(id) {
    return STUB_FOOTBALL_SCHEDULE.find((game)=>game.id === id);
}
}),
"[project]/apps/web/lib/pythia/football/teamProfiles.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STUB_TEAM_PROFILES",
    ()=>STUB_TEAM_PROFILES,
    "getTeamProfile",
    ()=>getTeamProfile
]);
const STUB_TEAM_PROFILES = [
    // NFL Teams
    {
        id: "chiefs",
        name: "Kansas City Chiefs",
        olPassStrength: 0.75,
        olRunStrength: 0.65,
        dlPassRushStrength: 0.70,
        dlRunStopStrength: 0.65,
        schemeVerticality: 0.70,
        schemeStability: 0.80,
        wrExplosiveness: 0.85,
        rbExplosiveness: 0.65,
        qbAggressiveness: 0.75,
        volatilityProfile: 0.30,
        aggression: 0.60,
        mistakeProneness: 0.25,
        ballSecurity: 0.85,
        redZoneOffenseRating: 0.80,
        redZoneDefenseRating: 0.65,
        rzDiscipline: 0.85,
        specialTeamsProfileRating: 0.75,
        stReturnThreat: 0.70,
        wrArchetypes: [
            "speedster",
            "technician"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.70,
        passProtectionAnticipation: 0.80,
        pace: 0.65,
        runLean: 0.40,
        protectLeadTendency: 0.75,
        comebackTendency: 0.85
    },
    {
        id: "ravens",
        name: "Baltimore Ravens",
        olPassStrength: 0.70,
        olRunStrength: 0.85,
        dlPassRushStrength: 0.75,
        dlRunStopStrength: 0.80,
        schemeVerticality: 0.65,
        schemeStability: 0.75,
        wrExplosiveness: 0.70,
        rbExplosiveness: 0.85,
        qbAggressiveness: 0.80,
        volatilityProfile: 0.40,
        aggression: 0.70,
        mistakeProneness: 0.35,
        ballSecurity: 0.75,
        redZoneOffenseRating: 0.75,
        redZoneDefenseRating: 0.75,
        rzDiscipline: 0.75,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.65,
        wrArchetypes: [
            "technician",
            "bully"
        ],
        cbArchetypes: [
            "press-man",
            "physical-zone"
        ],
        passRushDeception: 0.75,
        passProtectionAnticipation: 0.70,
        pace: 0.70,
        runLean: 0.65,
        protectLeadTendency: 0.70,
        comebackTendency: 0.75
    },
    {
        id: "lions",
        name: "Detroit Lions",
        olPassStrength: 0.80,
        olRunStrength: 0.85,
        dlPassRushStrength: 0.75,
        dlRunStopStrength: 0.70,
        schemeVerticality: 0.70,
        schemeStability: 0.75,
        wrExplosiveness: 0.80,
        rbExplosiveness: 0.75,
        qbAggressiveness: 0.70,
        volatilityProfile: 0.35,
        aggression: 0.65,
        mistakeProneness: 0.30,
        ballSecurity: 0.80,
        redZoneOffenseRating: 0.85,
        redZoneDefenseRating: 0.70,
        rzDiscipline: 0.80,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.65,
        wrArchetypes: [
            "speedster",
            "big-slot"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.70,
        passProtectionAnticipation: 0.80,
        pace: 0.60,
        runLean: 0.55,
        protectLeadTendency: 0.80,
        comebackTendency: 0.70
    },
    {
        id: "rams",
        name: "Los Angeles Rams",
        olPassStrength: 0.65,
        olRunStrength: 0.60,
        dlPassRushStrength: 0.80,
        dlRunStopStrength: 0.65,
        schemeVerticality: 0.75,
        schemeStability: 0.70,
        wrExplosiveness: 0.75,
        rbExplosiveness: 0.65,
        qbAggressiveness: 0.65,
        volatilityProfile: 0.45,
        aggression: 0.60,
        mistakeProneness: 0.40,
        ballSecurity: 0.70,
        redZoneOffenseRating: 0.65,
        redZoneDefenseRating: 0.75,
        rzDiscipline: 0.70,
        specialTeamsProfileRating: 0.65,
        stReturnThreat: 0.60,
        wrArchetypes: [
            "speedster",
            "technician"
        ],
        cbArchetypes: [
            "press-man",
            "match-zone"
        ],
        passRushDeception: 0.80,
        passProtectionAnticipation: 0.65,
        pace: 0.55,
        runLean: 0.45,
        protectLeadTendency: 0.65,
        comebackTendency: 0.70
    },
    {
        id: "eagles",
        name: "Philadelphia Eagles",
        olPassStrength: 0.75,
        olRunStrength: 0.80,
        dlPassRushStrength: 0.70,
        dlRunStopStrength: 0.75,
        schemeVerticality: 0.65,
        schemeStability: 0.75,
        wrExplosiveness: 0.80,
        rbExplosiveness: 0.75,
        qbAggressiveness: 0.65,
        volatilityProfile: 0.35,
        aggression: 0.65,
        mistakeProneness: 0.30,
        ballSecurity: 0.80,
        redZoneOffenseRating: 0.75,
        redZoneDefenseRating: 0.70,
        rzDiscipline: 0.75,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.65,
        wrArchetypes: [
            "speedster",
            "bully"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.70,
        passProtectionAnticipation: 0.75,
        pace: 0.70,
        runLean: 0.55,
        protectLeadTendency: 0.75,
        comebackTendency: 0.70
    },
    {
        id: "cowboys",
        name: "Dallas Cowboys",
        olPassStrength: 0.70,
        olRunStrength: 0.65,
        dlPassRushStrength: 0.75,
        dlRunStopStrength: 0.65,
        schemeVerticality: 0.70,
        schemeStability: 0.70,
        wrExplosiveness: 0.75,
        rbExplosiveness: 0.70,
        qbAggressiveness: 0.70,
        volatilityProfile: 0.45,
        aggression: 0.65,
        mistakeProneness: 0.40,
        ballSecurity: 0.70,
        redZoneOffenseRating: 0.70,
        redZoneDefenseRating: 0.65,
        rzDiscipline: 0.70,
        specialTeamsProfileRating: 0.65,
        stReturnThreat: 0.60,
        wrArchetypes: [
            "speedster",
            "technician"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.75,
        passProtectionAnticipation: 0.70,
        pace: 0.60,
        runLean: 0.50,
        protectLeadTendency: 0.65,
        comebackTendency: 0.70
    },
    {
        id: "saints",
        name: "New Orleans Saints",
        olPassStrength: 0.65,
        olRunStrength: 0.65,
        dlPassRushStrength: 0.70,
        dlRunStopStrength: 0.70,
        schemeVerticality: 0.65,
        schemeStability: 0.70,
        wrExplosiveness: 0.70,
        rbExplosiveness: 0.70,
        qbAggressiveness: 0.60,
        volatilityProfile: 0.40,
        aggression: 0.60,
        mistakeProneness: 0.35,
        ballSecurity: 0.75,
        redZoneOffenseRating: 0.70,
        redZoneDefenseRating: 0.70,
        rzDiscipline: 0.75,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.65,
        wrArchetypes: [
            "technician",
            "big-slot"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.70,
        passProtectionAnticipation: 0.65,
        pace: 0.55,
        runLean: 0.55,
        protectLeadTendency: 0.70,
        comebackTendency: 0.65
    },
    {
        id: "panthers",
        name: "Carolina Panthers",
        olPassStrength: 0.50,
        olRunStrength: 0.55,
        dlPassRushStrength: 0.55,
        dlRunStopStrength: 0.60,
        schemeVerticality: 0.60,
        schemeStability: 0.60,
        wrExplosiveness: 0.60,
        rbExplosiveness: 0.65,
        qbAggressiveness: 0.55,
        volatilityProfile: 0.55,
        aggression: 0.55,
        mistakeProneness: 0.50,
        ballSecurity: 0.60,
        redZoneOffenseRating: 0.55,
        redZoneDefenseRating: 0.60,
        rzDiscipline: 0.65,
        specialTeamsProfileRating: 0.60,
        stReturnThreat: 0.55,
        wrArchetypes: [
            "technician",
            "contested"
        ],
        cbArchetypes: [
            "off-zone",
            "match-zone"
        ],
        passRushDeception: 0.55,
        passProtectionAnticipation: 0.50,
        pace: 0.55,
        runLean: 0.50,
        protectLeadTendency: 0.60,
        comebackTendency: 0.60
    },
    {
        id: "dolphins",
        name: "Miami Dolphins",
        olPassStrength: 0.70,
        olRunStrength: 0.60,
        dlPassRushStrength: 0.65,
        dlRunStopStrength: 0.60,
        schemeVerticality: 0.80,
        schemeStability: 0.70,
        wrExplosiveness: 0.90,
        rbExplosiveness: 0.75,
        qbAggressiveness: 0.75,
        volatilityProfile: 0.40,
        aggression: 0.70,
        mistakeProneness: 0.35,
        ballSecurity: 0.75,
        redZoneOffenseRating: 0.70,
        redZoneDefenseRating: 0.60,
        rzDiscipline: 0.70,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.70,
        wrArchetypes: [
            "speedster",
            "slot-burner"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.65,
        passProtectionAnticipation: 0.70,
        pace: 0.75,
        runLean: 0.35,
        protectLeadTendency: 0.65,
        comebackTendency: 0.75
    },
    {
        id: "bills",
        name: "Buffalo Bills",
        olPassStrength: 0.75,
        olRunStrength: 0.70,
        dlPassRushStrength: 0.75,
        dlRunStopStrength: 0.70,
        schemeVerticality: 0.75,
        schemeStability: 0.75,
        wrExplosiveness: 0.80,
        rbExplosiveness: 0.70,
        qbAggressiveness: 0.80,
        volatilityProfile: 0.35,
        aggression: 0.70,
        mistakeProneness: 0.30,
        ballSecurity: 0.80,
        redZoneOffenseRating: 0.75,
        redZoneDefenseRating: 0.75,
        rzDiscipline: 0.80,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.65,
        wrArchetypes: [
            "speedster",
            "contested"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.75,
        passProtectionAnticipation: 0.75,
        pace: 0.65,
        runLean: 0.45,
        protectLeadTendency: 0.70,
        comebackTendency: 0.80
    },
    // CFB Teams
    {
        id: "alabama",
        name: "Alabama Crimson Tide",
        olPassStrength: 0.85,
        olRunStrength: 0.85,
        dlPassRushStrength: 0.80,
        dlRunStopStrength: 0.85,
        schemeVerticality: 0.70,
        schemeStability: 0.85,
        wrExplosiveness: 0.85,
        rbExplosiveness: 0.85,
        qbAggressiveness: 0.75,
        volatilityProfile: 0.25,
        aggression: 0.65,
        mistakeProneness: 0.20,
        ballSecurity: 0.90,
        redZoneOffenseRating: 0.85,
        redZoneDefenseRating: 0.85,
        rzDiscipline: 0.90,
        specialTeamsProfileRating: 0.80,
        stReturnThreat: 0.75,
        wrArchetypes: [
            "speedster",
            "bully"
        ],
        cbArchetypes: [
            "press-man",
            "physical-zone"
        ],
        passRushDeception: 0.80,
        passProtectionAnticipation: 0.85,
        pace: 0.60,
        runLean: 0.50,
        protectLeadTendency: 0.80,
        comebackTendency: 0.75
    },
    {
        id: "fsu",
        name: "Florida State Seminoles",
        olPassStrength: 0.70,
        olRunStrength: 0.70,
        dlPassRushStrength: 0.75,
        dlRunStopStrength: 0.70,
        schemeVerticality: 0.70,
        schemeStability: 0.70,
        wrExplosiveness: 0.75,
        rbExplosiveness: 0.75,
        qbAggressiveness: 0.70,
        volatilityProfile: 0.40,
        aggression: 0.65,
        mistakeProneness: 0.35,
        ballSecurity: 0.75,
        redZoneOffenseRating: 0.70,
        redZoneDefenseRating: 0.75,
        rzDiscipline: 0.75,
        specialTeamsProfileRating: 0.70,
        stReturnThreat: 0.70,
        wrArchetypes: [
            "speedster",
            "technician"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.75,
        passProtectionAnticipation: 0.70,
        pace: 0.65,
        runLean: 0.50,
        protectLeadTendency: 0.70,
        comebackTendency: 0.70
    },
    {
        id: "ohio-st",
        name: "Ohio State Buckeyes",
        olPassStrength: 0.85,
        olRunStrength: 0.80,
        dlPassRushStrength: 0.80,
        dlRunStopStrength: 0.80,
        schemeVerticality: 0.75,
        schemeStability: 0.80,
        wrExplosiveness: 0.90,
        rbExplosiveness: 0.80,
        qbAggressiveness: 0.75,
        volatilityProfile: 0.30,
        aggression: 0.70,
        mistakeProneness: 0.25,
        ballSecurity: 0.85,
        redZoneOffenseRating: 0.85,
        redZoneDefenseRating: 0.80,
        rzDiscipline: 0.85,
        specialTeamsProfileRating: 0.75,
        stReturnThreat: 0.75,
        wrArchetypes: [
            "speedster",
            "contested"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.80,
        passProtectionAnticipation: 0.85,
        pace: 0.65,
        runLean: 0.45,
        protectLeadTendency: 0.75,
        comebackTendency: 0.75
    },
    {
        id: "oregon",
        name: "Oregon Ducks",
        olPassStrength: 0.80,
        olRunStrength: 0.75,
        dlPassRushStrength: 0.75,
        dlRunStopStrength: 0.75,
        schemeVerticality: 0.80,
        schemeStability: 0.75,
        wrExplosiveness: 0.85,
        rbExplosiveness: 0.80,
        qbAggressiveness: 0.80,
        volatilityProfile: 0.35,
        aggression: 0.70,
        mistakeProneness: 0.30,
        ballSecurity: 0.80,
        redZoneOffenseRating: 0.80,
        redZoneDefenseRating: 0.75,
        rzDiscipline: 0.80,
        specialTeamsProfileRating: 0.75,
        stReturnThreat: 0.70,
        wrArchetypes: [
            "speedster",
            "slot-burner"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.75,
        passProtectionAnticipation: 0.80,
        pace: 0.75,
        runLean: 0.40,
        protectLeadTendency: 0.70,
        comebackTendency: 0.75
    },
    {
        id: "georgia",
        name: "Georgia Bulldogs",
        olPassStrength: 0.85,
        olRunStrength: 0.85,
        dlPassRushStrength: 0.85,
        dlRunStopStrength: 0.90,
        schemeVerticality: 0.65,
        schemeStability: 0.85,
        wrExplosiveness: 0.80,
        rbExplosiveness: 0.85,
        qbAggressiveness: 0.70,
        volatilityProfile: 0.25,
        aggression: 0.65,
        mistakeProneness: 0.20,
        ballSecurity: 0.90,
        redZoneOffenseRating: 0.85,
        redZoneDefenseRating: 0.90,
        rzDiscipline: 0.90,
        specialTeamsProfileRating: 0.80,
        stReturnThreat: 0.70,
        wrArchetypes: [
            "speedster",
            "technician"
        ],
        cbArchetypes: [
            "press-man",
            "physical-zone"
        ],
        passRushDeception: 0.85,
        passProtectionAnticipation: 0.85,
        pace: 0.55,
        runLean: 0.55,
        protectLeadTendency: 0.85,
        comebackTendency: 0.70
    },
    {
        id: "clemson",
        name: "Clemson Tigers",
        olPassStrength: 0.75,
        olRunStrength: 0.75,
        dlPassRushStrength: 0.80,
        dlRunStopStrength: 0.75,
        schemeVerticality: 0.70,
        schemeStability: 0.75,
        wrExplosiveness: 0.80,
        rbExplosiveness: 0.75,
        qbAggressiveness: 0.75,
        volatilityProfile: 0.35,
        aggression: 0.70,
        mistakeProneness: 0.30,
        ballSecurity: 0.80,
        redZoneOffenseRating: 0.75,
        redZoneDefenseRating: 0.80,
        rzDiscipline: 0.80,
        specialTeamsProfileRating: 0.75,
        stReturnThreat: 0.70,
        wrArchetypes: [
            "speedster",
            "technician"
        ],
        cbArchetypes: [
            "press-man",
            "off-zone"
        ],
        passRushDeception: 0.80,
        passProtectionAnticipation: 0.75,
        pace: 0.65,
        runLean: 0.50,
        protectLeadTendency: 0.75,
        comebackTendency: 0.75
    }
];
function getTeamProfile(teamId) {
    const profile = STUB_TEAM_PROFILES.find((p)=>p.id === teamId);
    if (!profile) {
        throw new Error(`Team profile not found for teamId: ${teamId}`);
    }
    return profile;
}
}),
"[project]/apps/web/lib/pythia/football/buildGameInput.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildPythiaGameInput",
    ()=>buildPythiaGameInput
]);
function buildTeamInput(profile) {
    return {
        teamId: profile.id,
        name: profile.name,
        offense: {
            qb: {
                name: "QB1",
                archetype: "field-general",
                aggression: profile.qbAggressiveness,
                scrambleAbility: 0.5,
                turnoverRisk: profile.mistakeProneness,
                sackAvoidance: 1 - profile.volatilityProfile,
                deepAccuracy: profile.schemeVerticality
            },
            wr1: {
                name: "WR1",
                archetype: "speedster",
                winRate: 0.5 + profile.wrExplosiveness * 0.3,
                separation: 0.5 + profile.wrExplosiveness * 0.2,
                explosive: profile.wrExplosiveness
            },
            wr2: {
                name: "WR2",
                archetype: "technician",
                winRate: 0.5,
                separation: 0.5,
                explosive: profile.wrExplosiveness * 0.8
            },
            slot: null,
            te1: null,
            rb1: {
                name: "RB1",
                visionGrade: 0.5,
                powerGrade: 0.5,
                explosiveness: profile.rbExplosiveness
            },
            ol: {
                passBlockGrade: profile.olPassStrength,
                runBlockGrade: profile.olRunStrength
            },
            wrRoomGrade: profile.wrExplosiveness,
            wrArchetypes: profile.wrArchetypes,
            scheme: "spread-air",
            pace: {
                playsPerGame: 60 + profile.pace * 15,
                secondsPerSnap: 30 - profile.pace * 10
            },
            explosives: {
                wrExplosiveness: profile.wrExplosiveness,
                rbExplosiveness: profile.rbExplosiveness,
                qbAggressiveness: profile.qbAggressiveness,
                schemeVerticality: profile.schemeVerticality
            },
            volatility: {
                aggression: profile.aggression,
                mistakeProneness: profile.mistakeProneness,
                sackSensitivity: profile.volatilityProfile,
                ballSecurity: profile.ballSecurity
            },
            script: {
                runLean: profile.runLean,
                pace: profile.pace,
                protectLeadTendency: profile.protectLeadTendency,
                comebackTendency: profile.comebackTendency
            },
            redZone: {
                runPush: profile.redZoneOffenseRating,
                condensedWrValue: profile.redZoneOffenseRating * 0.9,
                teUtility: profile.redZoneOffenseRating * 0.8,
                discipline: profile.rzDiscipline
            },
            specialTeams: {
                returnThreat: profile.stReturnThreat,
                kickReturnTD: profile.stReturnThreat * 0.1,
                puntReturnTD: profile.stReturnThreat * 0.05,
                allowedReturnThreat: 1 - profile.specialTeamsProfileRating * 0.5,
                kickCoverageLiability: 1 - profile.specialTeamsProfileRating * 0.5,
                puntCoverageLiability: 1 - profile.specialTeamsProfileRating * 0.4,
                kickerAccuracy: profile.specialTeamsProfileRating,
                kickerRange: profile.specialTeamsProfileRating * 55,
                punterAverage: profile.specialTeamsProfileRating * 45,
                punterHangTime: profile.specialTeamsProfileRating * 4.5,
                blockRisk: (1 - profile.specialTeamsProfileRating) * 0.3,
                muffRisk: (1 - profile.specialTeamsProfileRating) * 0.3,
                fakeRate: 0.02,
                coverageGrade: profile.specialTeamsProfileRating
            }
        },
        defense: {
            cb1: {
                name: "CB1",
                archetype: "press-physical",
                manCoverageGrade: 0.5,
                zoneCoverageGrade: 0.5,
                penaltyRate: 0.05
            },
            cb2: {
                name: "CB2",
                archetype: "off-zone",
                manCoverageGrade: 0.5,
                zoneCoverageGrade: 0.5,
                penaltyRate: 0.05
            },
            slotCb: null,
            front: {
                passRushGrade: profile.dlPassRushStrength,
                runDefenseGrade: profile.dlRunStopStrength,
                runFitDiscipline: 0.7
            },
            teCoverageGrade: 0.5,
            cbRoomGrade: 0.5,
            cbArchetypes: profile.cbArchetypes,
            coverageScheme: "zone-heavy",
            frontStyle: "four-man-rush",
            explosives: {
                explosivePassAllowed: 1 - profile.dlPassRushStrength,
                explosiveRunAllowed: 1 - profile.dlRunStopStrength,
                bustRate: 0.1,
                tackleReliability: 0.7
            },
            volatility: {
                pressureRate: profile.dlPassRushStrength,
                havocRate: 0.1,
                ballHawkRate: 0.05,
                tacklingVariance: 0.15
            },
            redZone: {
                gapIntegrity: profile.redZoneDefenseRating,
                passContest: profile.redZoneDefenseRating * 0.9,
                compressionSkill: profile.redZoneDefenseRating * 0.85,
                stopRate: profile.redZoneDefenseRating,
                goalLineStuffRate: profile.redZoneDefenseRating * 0.3
            },
            passRush: {
                deception: profile.passRushDeception
            }
        },
        penalties: {
            discipline: profile.rzDiscipline,
            dbPhysicality: 0.5,
            olHoldingTendency: 0.5,
            passRushViolence: 0.5
        },
        momentum: {
            momentumForm: 0.5,
            pressureHandling: 1 - profile.volatilityProfile,
            collapseRisk: profile.mistakeProneness,
            slowStartRisk: 0.3
        },
        receivers: {
            wr1: {
                alphaLevel: 0.7,
                size: 72,
                speed: 4.4,
                separation: 0.6,
                contestedCatch: 0.5,
                slotRate: 0.2
            },
            wr2: {
                alphaLevel: 0.5,
                size: 70,
                speed: 4.5,
                separation: 0.5,
                contestedCatch: 0.4,
                slotRate: 0.3
            }
        },
        corners: {
            cb1: {
                coverageGrade: 0.6,
                size: 72,
                speed: 4.4,
                press: 0.6,
                zone: 0.5,
                ballSkills: 0.5,
                physicality: 0.6,
                slotRate: 0.1
            },
            cb2: {
                coverageGrade: 0.5,
                size: 71,
                speed: 4.5,
                press: 0.4,
                zone: 0.6,
                ballSkills: 0.4,
                physicality: 0.5,
                slotRate: 0.2
            }
        },
        passRush: {
            edgeRushThreat: profile.dlPassRushStrength,
            interiorRushThreat: profile.dlPassRushStrength * 0.8,
            blitzRate: 0.25,
            blitzEffectiveness: 0.5,
            stuntComplexity: profile.passRushDeception,
            rushDiscipline: 0.7
        },
        passProtection: {
            tacklePassBlock: profile.olPassStrength,
            interiorPassBlock: profile.olPassStrength * 0.9,
            rbTePassPro: 0.5,
            quickGameUsage: 0.3,
            maxProtectUsage: 0.2,
            qbPressureHandling: profile.passProtectionAnticipation
        }
    };
}
function buildPythiaGameInput(game, homeProfile, awayProfile) {
    const input = {
        gameId: game.id,
        homeTeam: buildTeamInput(homeProfile),
        awayTeam: buildTeamInput(awayProfile),
        venue: {
            name: "Stadium",
            surface: "turf"
        },
        refs: {
            crew: {
                overallFlagRate: 0.5,
                dpiBias: 0.5,
                defHoldBias: 0.5,
                offHoldBias: 0.5,
                roughnessStrictness: 0.5,
                homeBias: 0.5
            }
        },
        conditions: {
            temperature: 65,
            windSpeed: 5,
            precipitation: false
        },
        context: {
            spread: game.spread,
            totalPoints: game.total
        },
        weather: {
            temperatureF: 65,
            windMph: 5,
            windGustMph: null,
            precipitationType: "none",
            precipitationIntensity: 0,
            fieldType: "turf"
        }
    };
    return {
        input,
        favoriteTeamId: game.favoriteTeamId
    };
}
}),
"[project]/apps/engine/src/metrics/wrCbMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeWrCbMatchups",
    ()=>computeWrCbMatchups,
    "computeWrMismatchForSide",
    ()=>computeWrMismatchForSide
]);
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
function computePairMismatch(wr, cb) {
    // Clamp all inputs to [0, 1] defensively
    const wrSize = clamp(wr.size, 0, 1);
    const wrSpeed = clamp(wr.speed, 0, 1);
    const wrSeparation = clamp(wr.separation, 0, 1);
    const wrContestedCatch = clamp(wr.contestedCatch, 0, 1);
    const cbSize = clamp(cb.size, 0, 1);
    const cbSpeed = clamp(cb.speed, 0, 1);
    const cbCoverageGrade = clamp(cb.coverageGrade, 0, 1);
    const cbZone = clamp(cb.zone, 0, 1);
    const cbBallSkills = clamp(cb.ballSkills, 0, 1);
    // Physical advantage
    const sizeDiff = wrSize - cbSize; // -1 to 1
    const speedDiff = wrSpeed - cbSpeed; // -1 to 1
    const physicalAdv = 0.35 * ((sizeDiff + speedDiff) / 2);
    // Separation vs coverage
    const coverageComposite = 0.5 * cbCoverageGrade + 0.5 * cbZone;
    const separationAdv = wrSeparation - coverageComposite; // -1 to 1
    const separationTerm = 0.40 * separationAdv;
    // Contested catch vs ball skills
    const contestedAdv = wrContestedCatch - cbBallSkills; // -1 to 1
    const contestedTerm = 0.25 * contestedAdv;
    // Total pair score
    const raw = physicalAdv + separationTerm + contestedTerm;
    // Rough range [-1, 1], but clamp to be safe
    return clamp(raw, -1, 1);
}
function computeWrMismatchForSide(offense, defense) {
    const { receivers } = offense;
    const { corners } = defense;
    const pairs = [];
    if (receivers.wr1 && corners.cb1) {
        const score = computePairMismatch(receivers.wr1, corners.cb1);
        pairs.push({
            score,
            weight: receivers.wr1.alphaLevel
        });
    }
    if (receivers.wr2 && corners.cb2) {
        const score = computePairMismatch(receivers.wr2, corners.cb2);
        pairs.push({
            score,
            weight: receivers.wr2.alphaLevel
        });
    }
    if (receivers.slot && corners.slot) {
        const score = computePairMismatch(receivers.slot, corners.slot);
        // Slot alpha is still alphaLevel; if missing, treat as 0
        pairs.push({
            score,
            weight: receivers.slot.alphaLevel
        });
    }
    // Normalize weights
    const totalWeight = pairs.reduce((sum, p)=>sum + p.weight, 0);
    if (totalWeight === 0 || pairs.length === 0) {
        return 0; // neutral if we have no defined matchups
    }
    const weightedSum = pairs.reduce((sum, p)=>sum + p.score * (p.weight / totalWeight), 0);
    return clamp(weightedSum, -1, 1);
}
function computeWrCbMatchups(homeTeam, awayTeam, favoriteIsHome) {
    const homeWrMismatchScore = computeWrMismatchForSide(homeTeam, awayTeam);
    const awayWrMismatchScore = computeWrMismatchForSide(awayTeam, homeTeam);
    const favoriteScore = favoriteIsHome ? homeWrMismatchScore : awayWrMismatchScore;
    const dogScore = favoriteIsHome ? awayWrMismatchScore : homeWrMismatchScore;
    const rawEdge = dogScore - favoriteScore; // theoretical [-2, 2]
    const wrMismatchEdgeForDog = clamp(rawEdge, -1, 1);
    return {
        homeWrMismatchScore,
        awayWrMismatchScore,
        wrMismatchEdgeForDog
    };
}
}),
"[project]/apps/engine/src/metrics/trenchesAdvantage.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeTrenches",
    ()=>computeTrenches
]);
function clamp(value, min = -1, max = 1) {
    return Math.max(min, Math.min(max, value));
}
function computeTrenchesForTeam(offense, defense, isPassingWeatherSuppressed) {
    const passBase = offense.ol.passBlockGrade - defense.front.passRushGrade;
    const runBase = offense.ol.runBlockGrade - defense.front.runDefenseGrade;
    let passAdv = passBase;
    let runAdv = runBase;
    if (isPassingWeatherSuppressed) {
        passAdv -= 0.2; // bad passing weather hurts pass protection edge
        runAdv += 0.1; // slightly boosts run edge importance
    }
    return {
        olPass: {
            advantage: clamp(passAdv),
            reasoning: "Heuristic OL pass protection advantage vs pass rush, adjusted for weather."
        },
        olRun: {
            advantage: clamp(runAdv),
            reasoning: "Heuristic OL run blocking advantage vs run defense, adjusted for weather."
        }
    };
}
function computeTrenches(game) {
    const isBadPassWeather = game.conditions.windSpeed > 20 || game.conditions.precipitation && game.conditions.windSpeed > 10;
    const home = computeTrenchesForTeam(game.homeTeam.offense, game.awayTeam.defense, isBadPassWeather);
    const away = computeTrenchesForTeam(game.awayTeam.offense, game.homeTeam.defense, isBadPassWeather);
    return {
        home,
        away
    };
}
}),
"[project]/apps/engine/src/metrics/schemeMatchup.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeSchemeMatchups",
    ()=>computeSchemeMatchups
]);
function clamp(value, min = -1, max = 1) {
    return Math.max(min, Math.min(max, value));
}
/**
 * Evaluate pass scheme fit: offense scheme vs coverage shell
 * Returns [-0.3, 0.3] where positive = offense has scheme edge in passing game
 */ function getPassSchemeScore(offenseScheme, coverageScheme) {
    // spread-air offense
    if (offenseScheme === "spread-air") {
        if (coverageScheme === "man-heavy") return 0.2; // Lots of space vs man
        if (coverageScheme === "cover-3") return 0.15; // Exploit single-high voids
        if (coverageScheme === "zone-heavy") return 0.1; // Some space vs zone
        if (coverageScheme === "match-quarters") return -0.05; // Quarters handles spread well
        if (coverageScheme === "quarters") return -0.05; // Quarters handles spread well
        if (coverageScheme === "2-high-shell") return 0.0; // Neutral
    }
    // spread-rpo offense
    if (offenseScheme === "spread-rpo") {
        if (coverageScheme === "cover-3") return 0.2; // Single-high vulnerable to RPO reads
        if (coverageScheme === "man-heavy") return 0.1; // Man can get caught in run fits
        if (coverageScheme === "zone-heavy") return 0.05; // Zone defenders in run fits
        if (coverageScheme === "match-quarters") return -0.1; // Quarters defender discipline vs RPO
        if (coverageScheme === "quarters") return -0.1; // Quarters defender discipline vs RPO
        if (coverageScheme === "2-high-shell") return -0.05; // Two-high generally limits RPO
    }
    // power-run offense
    if (offenseScheme === "power-run") {
        if (coverageScheme === "man-heavy") return 0.05; // Light boxes in man coverage
        if (coverageScheme === "cover-3") return 0.0; // Neutral for pass
        if (coverageScheme === "zone-heavy") return 0.0; // Neutral for pass
        if (coverageScheme === "match-quarters") return -0.05; // Heavy coverage, less pass threat
        if (coverageScheme === "quarters") return -0.05; // Heavy coverage, less pass threat
        if (coverageScheme === "2-high-shell") return 0.0; // Neutral
    }
    // vertical-shot offense
    if (offenseScheme === "vertical-shot") {
        if (coverageScheme === "man-heavy") return 0.15; // Man coverage vulnerable to vertical shots
        if (coverageScheme === "cover-3") return 0.1; // Single-high allows some vertical
        if (coverageScheme === "2-high-shell") return -0.2; // Two-high kills vertical passing
        if (coverageScheme === "match-quarters") return -0.15; // Quarters limits deep shots
        if (coverageScheme === "quarters") return -0.15; // Quarters limits deep shots
        if (coverageScheme === "zone-heavy") return -0.1; // Zone drops limit vertical
    }
    // heavy-play-action offense
    if (offenseScheme === "heavy-play-action") {
        if (coverageScheme === "man-heavy") return 0.1; // Man LBs bite on PA
        if (coverageScheme === "cover-3") return 0.15; // Single-high LBs vulnerable to PA
        if (coverageScheme === "zone-heavy") return 0.05; // Some PA advantage
        if (coverageScheme === "match-quarters") return 0.0; // Neutral
        if (coverageScheme === "quarters") return 0.0; // Neutral
        if (coverageScheme === "2-high-shell") return 0.0; // Neutral
    }
    return 0.0; // Default neutral
}
/**
 * Evaluate run scheme fit: offense scheme vs front style
 * Returns [-0.3, 0.3] where positive = offense has scheme edge in running game
 */ function getRunSchemeScore(offenseScheme, frontStyle) {
    // spread-air offense
    if (offenseScheme === "spread-air") {
        if (frontStyle === "four-man-rush") return 0.1; // Light boxes for run
        if (frontStyle === "blitz-heavy") return 0.0; // Mixed
        if (frontStyle === "gap-control-run-first") return -0.05; // Stout vs run
        if (frontStyle === "stunt-heavy") return 0.05; // Stunts create gaps
    }
    // spread-rpo offense
    if (offenseScheme === "spread-rpo") {
        if (frontStyle === "four-man-rush") return 0.15; // Light boxes, RPO exploits
        if (frontStyle === "blitz-heavy") return 0.2; // Blitzing LBs create RPO voids
        if (frontStyle === "gap-control-run-first") return -0.1; // Disciplined fits hurt RPO
        if (frontStyle === "stunt-heavy") return 0.1; // Stunts create running lanes
    }
    // power-run offense
    if (offenseScheme === "power-run") {
        if (frontStyle === "four-man-rush") return 0.1; // Light boxes favor power
        if (frontStyle === "blitz-heavy") return 0.15; // Blitzes create running lanes
        if (frontStyle === "gap-control-run-first") return -0.15; // Gap control designed to stop power
        if (frontStyle === "stunt-heavy") return 0.2; // Stunts leave interior soft
    }
    // vertical-shot offense
    if (offenseScheme === "vertical-shot") {
        if (frontStyle === "four-man-rush") return 0.0; // Neutral for run game
        if (frontStyle === "blitz-heavy") return -0.1; // Blitzes limit run game
        if (frontStyle === "gap-control-run-first") return -0.05; // Slight disadvantage
        if (frontStyle === "stunt-heavy") return 0.0; // Neutral
    }
    // heavy-play-action offense
    if (offenseScheme === "heavy-play-action") {
        if (frontStyle === "four-man-rush") return 0.1; // Good for run
        if (frontStyle === "blitz-heavy") return 0.2; // Blitzing LBs vulnerable to PA and run
        if (frontStyle === "gap-control-run-first") return -0.1; // Disciplined gaps hurt run game
        if (frontStyle === "stunt-heavy") return 0.15; // Stunts create running lanes
    }
    return 0.0; // Default neutral
}
/**
 * Compute overall scheme advantage for one side (offense vs opposing defense)
 * Weights: pass scheme 60%, run scheme 40%
 */ function computeSchemeForSide(offense, defense) {
    const passScore = getPassSchemeScore(offense.scheme, defense.coverageScheme);
    const runScore = getRunSchemeScore(offense.scheme, defense.frontStyle);
    // Weight pass game more heavily (60/40 split)
    const advantage = 0.6 * passScore + 0.4 * runScore;
    const reasoning = `Pass scheme (${offense.scheme} vs ${defense.coverageScheme}): ${passScore.toFixed(2)}; Run scheme (${offense.scheme} vs ${defense.frontStyle}): ${runScore.toFixed(2)}`;
    return {
        advantage: clamp(advantage, -0.3, 0.3),
        reasoning
    };
}
function computeSchemeMatchups(game) {
    const home = computeSchemeForSide(game.homeTeam.offense, game.awayTeam.defense);
    const away = computeSchemeForSide(game.awayTeam.offense, game.homeTeam.defense);
    return {
        home,
        away
    };
}
}),
"[project]/apps/engine/src/metrics/paceIndex.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computePaceEdge",
    ()=>computePaceEdge
]);
function computePaceEdge(game) {
    const homePace = game.homeTeam.offense.pace;
    const awayPace = game.awayTeam.offense.pace;
    const homePlays = homePace.playsPerGame;
    const awayPlays = awayPace.playsPerGame;
    if (homePlays + awayPlays === 0) return 0;
    const diff = homePlays - awayPlays;
    const normalized = diff / (homePlays + awayPlays); // roughly -1 to +1
    return Math.max(-1, Math.min(1, normalized));
}
}),
"[project]/apps/engine/src/metrics/upsetRisk.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeUpsetRisk",
    ()=>computeUpsetRisk
]);
function normalizeEdge(edge) {
    return Math.max(0, Math.min(1, (edge + 1) / 2));
}
/**
 * ============================================================================
 * UPSET RISK FACTOR WIRING MAP
 * ============================================================================
 *
 * This map documents all factors feeding into upset risk calculation.
 * All factors are normalized to [-1, 1] range before weighting.
 *
 * Category Legend:
 *   STRUCTURAL = Core team quality/matchup advantages (talent, scheme, execution)
 *   VOLATILITY = Chaos, variance, and context factors that widen outcome distribution
 *
 * Factor                        | Category    | Weight | Range    | Sign Convention
 * ----------------------------- | ----------- | ------ | -------- | ---------------
 * trenchesEdgeForDog            | STRUCTURAL  | 0.11   | [-1, 1]  | + = dog better
 * explosiveEdgeForDog           | STRUCTURAL  | 0.16   | [-1, 1]  | + = dog better
 * schemeEdgeForDog              | STRUCTURAL  | 0.11   | [-1, 1]  | + = dog better
 * rbEdgeForDog                  | STRUCTURAL  | 0.06   | [-1, 1]  | + = dog better
 * wrCbArchetypeEdgeForDog       | STRUCTURAL  | 0.14   | [-1, 1]  | + = dog better
 * redZoneEdgeForDog             | STRUCTURAL  | 0.05   | [-1, 1]  | + = dog better
 * passRushEdgeForDog            | STRUCTURAL  | 0.04   | [-1, 1]  | + = dog better
 * volatilityEdgeForDog          | VOLATILITY  | 0.08   | [-1, 1]  | + = dog better
 * refTiltForDog                 | VOLATILITY  | 0.07   | [-1, 1]  | + = dog better
 * weatherEdgeForDog             | VOLATILITY  | 0.06   | [-1, 1]  | + = dog better
 * specialTeamsVolatilityForDog  | VOLATILITY  | 0.09   | [-1, 1]  | + = dog better
 * momentumEdgeForDog            | VOLATILITY  | 0.03   | [-1, 1]  | + = dog better
 *
 * STRUCTURAL SUM:  0.11 + 0.16 + 0.11 + 0.06 + 0.14 + 0.05 + 0.04 = 0.67
 * VOLATILITY SUM:  0.08 + 0.07 + 0.06 + 0.09 + 0.03 = 0.33
 * TOTAL SUM:       1.00
 *
 * NOTE: The following factors are present in UpsetRiskFactors but NOT currently weighted:
 *   - wrCbEdgeForDog (overall WR/CB matchup - superseded by wrCbArchetypeEdgeForDog)
 *   - gameStateEdgeForDog (game script/flow - currently captured via other factors)
 */ const TRENCHES_WEIGHT = 0.11; // STRUCTURAL
const EXPLOSIVE_WEIGHT = 0.16; // STRUCTURAL
const SCHEME_WEIGHT = 0.11; // STRUCTURAL
const VOLATILITY_WEIGHT = 0.08; // VOLATILITY
const REFS_WEIGHT = 0.07; // VOLATILITY
const WEATHER_WEIGHT = 0.06; // VOLATILITY
const RB_WEIGHT = 0.06; // STRUCTURAL
const WR_CB_ARCHETYPE_WEIGHT = 0.14; // STRUCTURAL
const RED_ZONE_WEIGHT = 0.05; // STRUCTURAL
const MOMENTUM_WEIGHT = 0.03; // VOLATILITY
const PASS_RUSH_WEIGHT = 0.04; // STRUCTURAL
const SPECIAL_TEAMS_WEIGHT = 0.09; // VOLATILITY
function computeUpsetRisk(favoriteTeamId, underdogTeamId, factors) {
    const t = normalizeEdge(factors.trenchesEdgeForDog);
    const e = normalizeEdge(factors.explosiveEdgeForDog);
    const s = normalizeEdge(factors.schemeEdgeForDog);
    const r = normalizeEdge(factors.refTiltForDog);
    const w = normalizeEdge(factors.weatherEdgeForDog);
    const v = normalizeEdge(factors.volatilityEdgeForDog);
    const rb = normalizeEdge(factors.rbEdgeForDog);
    const wrCbArch = normalizeEdge(factors.wrCbArchetypeEdgeForDog);
    const rz = normalizeEdge(factors.redZoneEdgeForDog);
    const m = normalizeEdge(factors.momentumEdgeForDog);
    const pr = normalizeEdge(factors.passRushEdgeForDog);
    const st = normalizeEdge(factors.specialTeamsVolatilityForDog);
    const raw = TRENCHES_WEIGHT * t + EXPLOSIVE_WEIGHT * e + SCHEME_WEIGHT * s + VOLATILITY_WEIGHT * v + REFS_WEIGHT * r + WEATHER_WEIGHT * w + RB_WEIGHT * rb + WR_CB_ARCHETYPE_WEIGHT * wrCbArch + RED_ZONE_WEIGHT * rz + MOMENTUM_WEIGHT * m + PASS_RUSH_WEIGHT * pr + SPECIAL_TEAMS_WEIGHT * st;
    const riskScore = Math.max(0, Math.min(1, raw));
    return {
        favoriteTeamId,
        underdogTeamId,
        riskScore,
        factors
    };
}
}),
"[project]/apps/engine/src/metrics/volatilityMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeVolatilityEdgeForDog",
    ()=>computeVolatilityEdgeForDog,
    "computeVolatilityMatchups",
    ()=>computeVolatilityMatchups
]);
/**
 * Compute volatility/chaos for one side (offense + opposing defense)
 * Returns a score in [-1, 1] where:
 *  - Positive = high-variance, chaotic environment (more turnovers, wild swings)
 *  - Negative = low-variance, boring, low-chaos environment
 *  - ~0 = average/neutral volatility
 */ function computeVolatilityForSide(offense, defense) {
    // 1) Offensive chaos driver
    // High aggression + mistakes + sack sensitivity = more chaos
    // Good ball security reduces chaos
    const offensiveChaos = 0.4 * offense.aggression + 0.35 * offense.mistakeProneness + 0.25 * offense.sackSensitivity - 0.25 * offense.ballSecurity;
    // 2) Defensive chaos driver
    // Pressure + havoc + ball-hawking + tackling variance = more swingy outcomes
    const defensiveChaos = 0.4 * defense.pressureRate + 0.3 * defense.havocRate + 0.2 * defense.ballHawkRate + 0.1 * defense.tacklingVariance;
    // 3) Combine - emphasize offensive volatility slightly more (60/40 split)
    const rawVolatility = 0.6 * offensiveChaos + 0.4 * defensiveChaos;
    // 4) Map to [-1, 1] centered at 0.5
    // 0.5 -> 0 (neutral), 1 -> 1 (high chaos), 0 -> -1 (low chaos)
    const centered = (rawVolatility - 0.5) * 2;
    const score = Math.max(-1, Math.min(1, centered));
    return score;
}
function computeVolatilityMatchups(game) {
    const homeVolatilityScore = computeVolatilityForSide(game.homeTeam.offense.volatility, game.awayTeam.defense.volatility);
    const awayVolatilityScore = computeVolatilityForSide(game.awayTeam.offense.volatility, game.homeTeam.defense.volatility);
    return {
        homeVolatilityScore,
        awayVolatilityScore
    };
}
function computeVolatilityEdgeForDog(matchups, isDogHome) {
    const dogScore = isDogHome ? matchups.homeVolatilityScore : matchups.awayVolatilityScore;
    const favoriteScore = isDogHome ? matchups.awayVolatilityScore : matchups.homeVolatilityScore;
    const edge = dogScore - favoriteScore;
    return Math.max(-1, Math.min(1, edge));
}
}),
"[project]/apps/engine/src/metrics/explosivesMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeExplosiveEdgeForDog",
    ()=>computeExplosiveEdgeForDog,
    "computeExplosiveMatchups",
    ()=>computeExplosiveMatchups
]);
/**
 * Compute explosive potential for one side (offense vs opposing defense)
 * Returns a score in [-1, 1] where:
 *  - Positive = high explosive upside (deep shots + long runs)
 *  - Negative = low explosive potential
 *  - ~0 = average/neutral explosive potential
 */ function computeExplosivesForSide(offense, defense) {
    // Offensive pass threat: WR explosiveness, QB aggressiveness, scheme verticality
    const offPassThreat = 0.5 * offense.wrExplosiveness + 0.3 * offense.qbAggressiveness + 0.2 * offense.schemeVerticality;
    // Offensive run threat: RB explosiveness, scheme verticality
    const offRunThreat = 0.7 * offense.rbExplosiveness + 0.3 * offense.schemeVerticality;
    // Defensive pass leak: explosive pass allowed, bust rate, tackle reliability
    const defPassLeak = 0.6 * defense.explosivePassAllowed + 0.3 * defense.bustRate - 0.3 * defense.tackleReliability;
    // Defensive run leak: explosive run allowed, tackle reliability
    const defRunLeak = 0.7 * defense.explosiveRunAllowed - 0.3 * defense.tackleReliability;
    // Combine offensive threat and defensive leak for pass and run
    const passExplosive = 0.6 * offPassThreat + 0.4 * defPassLeak;
    const runExplosive = 0.6 * offRunThreat + 0.4 * defRunLeak;
    // Weight pass explosiveness more heavily (75/25 split)
    const rawExplosives = 0.75 * passExplosive + 0.25 * runExplosive;
    // rawExplosives is roughly in [0, 1], map to [-1, 1] centered at 0.5
    const centered = (rawExplosives - 0.5) * 2;
    const score = Math.max(-1, Math.min(1, centered));
    return score;
}
function computeExplosiveMatchups(game) {
    const homeExplosivesScore = computeExplosivesForSide(game.homeTeam.offense.explosives, game.awayTeam.defense.explosives);
    const awayExplosivesScore = computeExplosivesForSide(game.awayTeam.offense.explosives, game.homeTeam.defense.explosives);
    return {
        homeExplosivesScore,
        awayExplosivesScore
    };
}
function computeExplosiveEdgeForDog(matchups, isDogHome, wrMismatchEdgeForDog) {
    const dogScore = isDogHome ? matchups.homeExplosivesScore : matchups.awayExplosivesScore;
    const favoriteScore = isDogHome ? matchups.awayExplosivesScore : matchups.homeExplosivesScore;
    const baseExplosiveEdgeForDog = dogScore - favoriteScore;
    // Internal weight for WR mismatch contribution to explosive factor
    const WR_MISMATCH_IN_EXPLOSIVE_WEIGHT = 0.35;
    // Apply WR mismatch adjustment
    const wrAdj = WR_MISMATCH_IN_EXPLOSIVE_WEIGHT * wrMismatchEdgeForDog;
    const rawExplosiveEdgeForDog = baseExplosiveEdgeForDog + wrAdj;
    const explosiveEdgeForDog = Math.max(-1, Math.min(1, rawExplosiveEdgeForDog));
    return explosiveEdgeForDog;
}
}),
"[project]/apps/engine/src/metrics/gameStateMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeGameStateEdgeForDog",
    ()=>computeGameStateEdgeForDog,
    "computeGameStateMatchups",
    ()=>computeGameStateMatchups
]);
/**
 * Normalize total points into shootout index [0, 1]
 * 0 = grindy/low-scoring, 1 = shootout/high-scoring
 */ function normalizeShootoutIndex(totalPoints) {
    const minTotal = 38;
    const maxTotal = 62;
    const clamped = Math.max(minTotal, Math.min(maxTotal, totalPoints));
    return (clamped - minTotal) / (maxTotal - minTotal);
}
/**
 * Normalize spread into blowout risk [0, 1]
 * 0 = pick'em, 1 = huge favorite (how much favorite controls script)
 */ function normalizeBlowoutRisk(spread) {
    const absSpread = Math.abs(spread);
    const minSpread = 0;
    const maxSpread = 21; // 3 TDs
    const clamped = Math.max(minSpread, Math.min(maxSpread, absSpread));
    return clamped / maxSpread;
}
/**
 * Compute game state score for one side
 * Returns [-1, 1] where positive = script/environment favors this team
 */ function computeGameStateForSide(ctx) {
    const { script, trenchesScore, explosivesScore, volatilityScore, isFavorite, shootoutIndex, blowoutRisk } = ctx;
    // Map runLean [0,1] → [-1,1]; -1 = pure pass, +1 = pure run
    const runLeanCentered = script.runLean * 2 - 1;
    // 1) Affinities
    // Shootout affinity: explosive, volatile, pass-leaning
    const shootoutAffinity = 0.5 * explosivesScore + 0.3 * volatilityScore + 0.2 * -runLeanCentered; // pass-leaning = negative runLeanCentered
    // Grind affinity: trenches, run-leaning, low volatility
    const grindAffinity = 0.5 * trenchesScore + 0.3 * runLeanCentered + 0.2 * -volatilityScore;
    // 2) Script fit: how well team's profile fits expected environment
    const scriptFit = shootoutIndex * shootoutAffinity + (1 - shootoutIndex) * grindAffinity;
    // 3) Role-based volatility adjustment
    // Chaos good for dog, bad for favorite
    const volatilityAdjustment = isFavorite ? -0.3 * volatilityScore : 0.3 * volatilityScore;
    // 4) Spread-based control: big favorites more likely to impose their preferred script
    const controlAdjustment = isFavorite ? 0.25 * blowoutRisk // favorite benefits from big spread
     : -0.25 * blowoutRisk; // big spread is bad for dog in terms of game state
    // 5) Comeback / protect-lead tendencies
    // Dogs with high comebackTendency benefit more when trailing scripts occur.
    // Favorites with high protectLeadTendency benefit from grindy scripts.
    const comebackImpact = (!isFavorite ? script.comebackTendency : 0) * 0.15 * shootoutIndex;
    const protectLeadImpact = (isFavorite ? script.protectLeadTendency : 0) * 0.15 * (1 - shootoutIndex);
    const raw = scriptFit + volatilityAdjustment + controlAdjustment + comebackImpact + protectLeadImpact;
    // 6) Clamp to [-1, 1]
    const clamped = Math.max(-1, Math.min(1, raw));
    return clamped;
}
function computeGameStateMatchups(game, trenches, explosives, volatility, favoriteIsHome) {
    const { context } = game;
    const shootoutIndex = normalizeShootoutIndex(context.totalPoints);
    const blowoutRisk = normalizeBlowoutRisk(context.spread);
    const homeIsFavorite = favoriteIsHome;
    const awayIsFavorite = !favoriteIsHome;
    const homeGameStateScore = computeGameStateForSide({
        script: game.homeTeam.offense.script,
        trenchesScore: trenches.homeTrenchScore,
        explosivesScore: explosives.homeExplosivesScore,
        volatilityScore: volatility.homeVolatilityScore,
        isFavorite: homeIsFavorite,
        shootoutIndex,
        blowoutRisk
    });
    const awayGameStateScore = computeGameStateForSide({
        script: game.awayTeam.offense.script,
        trenchesScore: trenches.awayTrenchScore,
        explosivesScore: explosives.awayExplosivesScore,
        volatilityScore: volatility.awayVolatilityScore,
        isFavorite: awayIsFavorite,
        shootoutIndex,
        blowoutRisk
    });
    return {
        homeGameStateScore,
        awayGameStateScore
    };
}
function computeGameStateEdgeForDog(gameState, dogIsHome) {
    const dogScore = dogIsHome ? gameState.homeGameStateScore : gameState.awayGameStateScore;
    const favoriteScore = dogIsHome ? gameState.awayGameStateScore : gameState.homeGameStateScore;
    const edge = dogScore - favoriteScore;
    return Math.max(-1, Math.min(1, edge));
}
}),
"[project]/apps/engine/src/metrics/weatherMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeWeatherEdgeForDog",
    ()=>computeWeatherEdgeForDog,
    "computeWeatherMatchups",
    ()=>computeWeatherMatchups
]);
/**
 * Compute wind index [0, 1]
 * 0 = calm, 1 = max relevant wind (25+ mph)
 */ function computeWindIndex(weather) {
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
 */ function computeColdIndex(weather) {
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
 */ function computePrecipIndex(weather) {
    if (weather.precipitationType === 'none') return 0;
    // Snow is a bit harsher than rain at same intensity
    const typeFactor = weather.precipitationType === 'snow' ? 1.2 : 1.0;
    const raw = weather.precipitationIntensity * typeFactor;
    return Math.max(0, Math.min(1, raw));
}
/**
 * Adjust weather impact based on field type
 * Dome = no impact, turf = reduced impact, grass = full impact
 */ function adjustForFieldType(base, weather) {
    if (weather.fieldType === 'dome') return 0; // no weather impact
    if (weather.fieldType === 'turf') return base * 0.7; // turf mitigates some impact
    return base; // grass = full impact
}
/**
 * Compute weather score for one side
 * Returns [-1, 1] where positive = weather helps this team
 */ function computeWeatherForSide(ctx) {
    const { weather, runLean, wrExplosiveness, schemeVerticality, ballSecurity, trenchScore, isHome } = ctx;
    const windIndex = computeWindIndex(weather);
    const coldIndex = computeColdIndex(weather);
    const precipIndex = computePrecipIndex(weather);
    // Pass reliance: more pass-heavy, more hurt by wind/precip/cold
    const passReliance = 1 - runLean;
    const deepReliance = 0.5 * wrExplosiveness + 0.5 * schemeVerticality;
    // Normalize trenchScore [-1,1] → [0,1] for run robustness
    const trenchRunRobustness = (trenchScore + 1) / 2;
    // Adjust indices for field type early
    const adjustedWindIndex = adjustForFieldType(windIndex, weather);
    const adjustedColdIndex = adjustForFieldType(coldIndex, weather);
    const adjustedPrecipIndex = adjustForFieldType(precipIndex, weather);
    // Base impact severity from environment (after field adjustment)
    const envSeverity = adjustedWindIndex + adjustedColdIndex + adjustedPrecipIndex;
    // 1) Penalties to passing game
    const windPenalty = adjustedWindIndex * (0.6 * passReliance + 0.4 * deepReliance);
    const precipPassingPenalty = adjustedPrecipIndex * (0.5 * passReliance + 0.5 * deepReliance);
    const coldPassingPenalty = adjustedColdIndex * 0.3 * passReliance;
    // 2) Ball security penalty (slick ball, footing)
    const ballSecurityPenalty = adjustedPrecipIndex * 0.4 * (1 - ballSecurity) + adjustedColdIndex * 0.2 * (1 - ballSecurity);
    // 3) Run game boost in bad conditions, boosted by trenches
    const runBoostBase = (adjustedWindIndex * 0.2 + adjustedPrecipIndex * 0.4 + adjustedColdIndex * 0.3) * runLean;
    const runBoost = runBoostBase * (0.5 + 0.5 * trenchRunRobustness); // trenches amplify run advantage
    // 4) Home familiarity bonus in bad weather
    const homeFamiliarity = isHome ? 0.05 * envSeverity : 0;
    const rawImpact = runBoost + homeFamiliarity - (windPenalty + precipPassingPenalty + coldPassingPenalty + ballSecurityPenalty);
    // Scale to be meaningful but bounded
    const SCALE = 1.2;
    const scaled = rawImpact * SCALE;
    const clamped = Math.max(-1, Math.min(1, scaled));
    return clamped;
}
function computeWeatherMatchups(game, trenches) {
    const { weather, homeTeam, awayTeam } = game;
    const homeWeatherScore = computeWeatherForSide({
        weather,
        runLean: homeTeam.offense.script.runLean,
        wrExplosiveness: homeTeam.offense.explosives.wrExplosiveness,
        schemeVerticality: homeTeam.offense.explosives.schemeVerticality,
        ballSecurity: homeTeam.offense.volatility.ballSecurity,
        trenchScore: trenches.homeTrenchScore,
        isHome: true
    });
    const awayWeatherScore = computeWeatherForSide({
        weather,
        runLean: awayTeam.offense.script.runLean,
        wrExplosiveness: awayTeam.offense.explosives.wrExplosiveness,
        schemeVerticality: awayTeam.offense.explosives.schemeVerticality,
        ballSecurity: awayTeam.offense.volatility.ballSecurity,
        trenchScore: trenches.awayTrenchScore,
        isHome: false
    });
    return {
        homeWeatherScore,
        awayWeatherScore
    };
}
function computeWeatherEdgeForDog(matchups, dogIsHome) {
    const dogScore = dogIsHome ? matchups.homeWeatherScore : matchups.awayWeatherScore;
    const favoriteScore = dogIsHome ? matchups.awayWeatherScore : matchups.homeWeatherScore;
    const edge = dogScore - favoriteScore;
    return Math.max(-1, Math.min(1, edge));
}
}),
"[project]/apps/engine/src/metrics/teMatchup.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeTeMatchups",
    ()=>computeTeMatchups
]);
function clamp(value, min = -1, max = 1) {
    return Math.max(min, Math.min(max, value));
}
function computeSingleTeMatchup(offense, defense) {
    // If no TE, return null
    if (!offense.te1) {
        return null;
    }
    const te = offense.te1;
    const grade = defense.teCoverageGrade;
    // Base advantage: TE win rate vs defense TE coverage grade
    let advantage = te.winRate - grade;
    // Style bonus based on coverage scheme and TE archetype
    if (te.archetype === "alpha-big") {
        // Big TEs do well against zone schemes
        if (defense.coverageScheme === "zone-heavy" || defense.coverageScheme === "cover-3" || defense.coverageScheme === "quarters" || defense.coverageScheme === "match-quarters") {
            advantage += 0.05;
        }
    }
    if (te.archetype === "shifty-yac") {
        // Shifty TEs do well against man coverage
        if (defense.coverageScheme === "man-heavy") {
            advantage += 0.05;
        }
    }
    // Scheme bonus: play-action heavy and power run schemes use TEs effectively
    if (offense.scheme === "heavy-play-action" || offense.scheme === "power-run") {
        advantage += 0.05;
    }
    // Clamp to [-1, 1]
    advantage = clamp(advantage);
    return {
        advantage,
        reasoning: "TE vs defense TE coverage grade and scheme-based style bonuses."
    };
}
function computeTeMatchups(game) {
    // Home TE vs Away defense
    const home = computeSingleTeMatchup(game.homeTeam.offense, game.awayTeam.defense);
    // Away TE vs Home defense
    const away = computeSingleTeMatchup(game.awayTeam.offense, game.homeTeam.defense);
    return {
        home,
        away
    };
}
}),
"[project]/apps/engine/src/metrics/rbOutlook.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeRbOutlooks",
    ()=>computeRbOutlooks
]);
function clamp01(x) {
    return Math.max(0, Math.min(1, x));
}
function computeSingleRbOutlook(offense, defense, runAdvantage, teamId, favoriteTeamId) {
    // a) RB talent score (0–1)
    const rb = offense.rb1;
    const rbTalent = 0.4 * rb.visionGrade + 0.3 * rb.powerGrade + 0.3 * rb.explosiveness;
    // b) Run trenches advantage normalized to [0, 1]
    const runAdv = runAdvantage; // -1 to 1
    const runAdvNorm = (runAdv + 1) / 2; // [0, 1]
    // c) Run fit discipline (defense)
    const runFit = defense.front.runFitDiscipline; // 0–1
    const runDef = defense.front.runDefenseGrade; // 0–1
    // d) Simple script flag
    const isFavorite = teamId === favoriteTeamId;
    const scriptFlag = isFavorite ? 0.1 : -0.1;
    // e) Environment Score (0–1)
    // Good RB, positive run advantage, undisciplined run fits → high environmentScore
    let envRaw = 0.4 * rbTalent + 0.3 * runAdvNorm + 0.2 * (1 - runFit) + 0.1 * (scriptFlag + 0.1); // shift slightly positive
    const environmentScore = clamp01(envRaw);
    // f) Suppression Risk (0–1)
    // High when: negative trenches, disciplined fits, high run defense, underdog
    const negativeRunAdv = Math.max(0, -runAdv); // 0 if runAdv >= 0, else up to 1
    let supRaw = 0.4 * negativeRunAdv + // front living in backfield
    0.3 * runFit + // disciplined fits choke cutback lanes
    0.2 * runDef + // high raw run defense
    0.1 * (scriptFlag < 0 ? 1 : 0); // underdog has extra risk of game script killing carries
    const suppressionRisk = clamp01(supRaw);
    // g) Reasoning
    const reasoning = "RB talent vs run trenches and front-seven run fits, adjusted for basic game script (favorite vs underdog).";
    return {
        environmentScore,
        suppressionRisk,
        reasoning
    };
}
function computeRbOutlooks(game, trenches, favoriteTeamId) {
    // Home RB outlook
    const home = computeSingleRbOutlook(game.homeTeam.offense, game.awayTeam.defense, trenches.home.olRun.advantage, game.homeTeam.teamId, favoriteTeamId);
    // Away RB outlook
    const away = computeSingleRbOutlook(game.awayTeam.offense, game.homeTeam.defense, trenches.away.olRun.advantage, game.awayTeam.teamId, favoriteTeamId);
    return {
        home,
        away
    };
}
}),
"[project]/apps/engine/src/metrics/refsMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeRefImpactForSide",
    ()=>computeRefImpactForSide,
    "computeRefMatchups",
    ()=>computeRefMatchups
]);
function computeRefImpactForSide(teamPenalties, refCrew, isHome) {
    // 1) Compute penalty pain
    const disciplineImpact = (refCrew.overallFlagRate - 0.5) * (1 - teamPenalties.discipline);
    const dbImpact = teamPenalties.dbPhysicality * (refCrew.dpiBias * 0.6 + refCrew.defHoldBias * 0.4);
    const olImpact = teamPenalties.olHoldingTendency * refCrew.offHoldBias;
    const passRushImpact = teamPenalties.passRushViolence * refCrew.roughnessStrictness;
    const penaltyPain = 0.35 * disciplineImpact + 0.25 * dbImpact + 0.20 * olImpact + 0.20 * passRushImpact;
    // 2) Home bias
    const homeBiasImpact = isHome ? refCrew.homeBias : -refCrew.homeBias;
    // 3) Raw score = home bias minus pain
    const rawScore = homeBiasImpact - penaltyPain;
    // 4) Scale and clamp into [-1, 1]
    const SCALE = 1.3;
    const scaled = rawScore * SCALE;
    return Math.max(-1, Math.min(1, scaled));
}
function computeRefMatchups(game) {
    const { homeTeam, awayTeam, refs } = game;
    const homeRefsScore = computeRefImpactForSide(homeTeam.penalties, refs.crew, true);
    const awayRefsScore = computeRefImpactForSide(awayTeam.penalties, refs.crew, false);
    return {
        homeRefsScore,
        awayRefsScore
    };
}
}),
"[project]/apps/engine/src/metrics/momentumMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeMomentumEdgeForDog",
    ()=>computeMomentumEdgeForDog,
    "computeMomentumForSide",
    ()=>computeMomentumForSide,
    "computeMomentumMatchups",
    ()=>computeMomentumMatchups
]);
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
function computeMomentumForSide(team, script, context, isFavorite) {
    const m = team.momentum;
    // 4.1 Base momentum
    let score = clamp(m.momentumForm, -1, 1);
    // 4.2 Pressure index from spread
    const absSpread = Math.abs(context.spread);
    // Map 0 → 1 (max pressure), 14+ → 0 (minimal pressure)
    const pressureIndex = 1 - clamp(absSpread / 14, 0, 1); // 0 to 1
    // 4.3 Pressure handling vs collapse risk
    const pressureSkill = clamp(m.pressureHandling, 0, 1);
    const collapse = clamp(m.collapseRisk, 0, 1);
    // netPressure range: roughly -0.7 to 1
    const netPressure = pressureSkill - 0.7 * collapse;
    // Normalize-ish into [-1, 1]
    const netPressureNormalized = clamp(netPressure, -1, 1);
    // Contribution scaled by how much pressure the game has
    const pressureContribution = 0.4 * pressureIndex * netPressureNormalized;
    score += pressureContribution;
    // 4.4 Script fit (lead vs chase)
    const protect = clamp(script.protectLeadTendency, 0, 1);
    const comeback = clamp(script.comebackTendency, 0, 1);
    let scriptFit;
    if (isFavorite) {
        // better if protect > comeback
        scriptFit = protect - comeback; // -1 to 1
    } else {
        // better if comeback > protect
        scriptFit = comeback - protect; // -1 to 1
    }
    const scriptContribution = 0.3 * scriptFit; // [-0.3, 0.3]
    score += scriptContribution;
    // 4.5 Slow start risk (hits favorites harder)
    const slowStart = clamp(m.slowStartRisk, 0, 1);
    if (isFavorite) {
        // scaled by pressureIndex so it's harsher in tight games
        const slowStartPenalty = 0.3 * slowStart * (0.5 + 0.5 * pressureIndex);
        score -= slowStartPenalty; // up to -0.3
    }
    // 4.6 Clamp final result
    return clamp(score, -1, 1);
}
function computeMomentumMatchups(homeTeam, awayTeam, homeScript, awayScript, context, favoriteIsHome) {
    const homeIsFavorite = favoriteIsHome;
    const awayIsFavorite = !favoriteIsHome;
    const homeMomentumScore = computeMomentumForSide(homeTeam, homeScript, context, homeIsFavorite);
    const awayMomentumScore = computeMomentumForSide(awayTeam, awayScript, context, awayIsFavorite);
    return {
        homeMomentumScore,
        awayMomentumScore
    };
}
function computeMomentumEdgeForDog(momentumMatchups, favoriteIsHome) {
    const favoriteScore = favoriteIsHome ? momentumMatchups.homeMomentumScore : momentumMatchups.awayMomentumScore;
    const dogScore = favoriteIsHome ? momentumMatchups.awayMomentumScore : momentumMatchups.homeMomentumScore;
    const raw = dogScore - favoriteScore; // theoretical range [-2, 2]
    return clamp(raw, -1, 1);
}
}),
"[project]/apps/engine/src/metrics/passRushMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computePassProComfortForSide",
    ()=>computePassProComfortForSide,
    "computePassRushMatchups",
    ()=>computePassRushMatchups
]);
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
function computePassProComfortForSide(offense, defense) {
    const pro = offense.passProtection;
    const rush = defense.passRush;
    // Clamp all inputs to [0, 1] defensively
    const edgeThreat = clamp(rush.edgeRushThreat, 0, 1);
    const tackleBlock = clamp(pro.tacklePassBlock, 0, 1);
    const interiorThreat = clamp(rush.interiorRushThreat, 0, 1);
    const interiorBlock = clamp(pro.interiorPassBlock, 0, 1);
    const blitzRate = clamp(rush.blitzRate, 0, 1);
    const blitzEff = clamp(rush.blitzEffectiveness, 0, 1);
    const quickGame = clamp(pro.quickGameUsage, 0, 1);
    const maxProtect = clamp(pro.maxProtectUsage, 0, 1);
    const rbTe = clamp(pro.rbTePassPro, 0, 1);
    const qbHandle = clamp(pro.qbPressureHandling, 0, 1);
    const discipline = clamp(rush.rushDiscipline, 0, 1);
    // Edge matchup: tackles vs edge rush
    const edgeMatchup = tackleBlock - edgeThreat; // -1 to 1
    const edgeTerm = 0.35 * edgeMatchup;
    // Interior matchup: guards/center vs interior rush
    const interiorMatchup = interiorBlock - interiorThreat; // -1 to 1
    const interiorTerm = 0.30 * interiorMatchup;
    // Blitz handling
    const blitzThreat = 0.6 * blitzRate + 0.4 * blitzEff; // 0 to 1
    const blitzCounter = 0.3 * quickGame + 0.2 * maxProtect + 0.2 * rbTe + 0.3 * qbHandle; // 0 to 1
    const blitzMatchup = blitzCounter - blitzThreat; // -1 to 1
    const blitzTerm = 0.25 * blitzMatchup;
    // Rush discipline vs QB pressure handling
    const chaos = 1 - discipline; // 0 to 1
    const chaosEffect = 0.1 * (qbHandle * chaos - (1 - qbHandle) * chaos); // approx [-0.1, 0.1]
    const disciplineTerm = chaosEffect;
    // Combine all terms
    let comfort = edgeTerm + interiorTerm + blitzTerm + disciplineTerm;
    comfort = clamp(comfort, -1, 1);
    return comfort;
}
function computePassRushMatchups(homeTeam, awayTeam, favoriteIsHome) {
    const homePassProComfort = computePassProComfortForSide(homeTeam, awayTeam);
    const awayPassProComfort = computePassProComfortForSide(awayTeam, homeTeam);
    const favoriteComfort = favoriteIsHome ? homePassProComfort : awayPassProComfort;
    const dogComfort = favoriteIsHome ? awayPassProComfort : homePassProComfort;
    const rawEdge = dogComfort - favoriteComfort; // [-2, 2] theoretical
    const passRushEdgeForDog = clamp(rawEdge, -1, 1);
    return {
        homePassProComfort,
        awayPassProComfort,
        passRushEdgeForDog
    };
}
}),
"[project]/apps/engine/src/metrics/factorCommentary.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildFactorCommentary",
    ()=>buildFactorCommentary,
    "describeEdge",
    ()=>describeEdge
]);
function describeEdge(edge) {
    if (edge >= 0.35) return "strongDog";
    if (edge >= 0.10) return "mildDog";
    if (edge <= -0.35) return "strongFav";
    if (edge <= -0.10) return "mildFav";
    return "neutral";
}
function buildFactorCommentary(factors) {
    return {
        trenches: {
            tilt: describeEdge(factors.trenchesEdgeForDog),
            text: "Trench play: OL/DL matchup quality"
        },
        explosive: {
            tilt: describeEdge(factors.explosiveEdgeForDog),
            text: "Explosive plays: big-play upside"
        },
        scheme: {
            tilt: describeEdge(factors.schemeEdgeForDog),
            text: "Scheme matchup: offensive/defensive fit"
        },
        volatility: {
            tilt: describeEdge(factors.volatilityEdgeForDog),
            text: "Volatility: chaos and variance"
        },
        refs: {
            tilt: describeEdge(factors.refTiltForDog),
            text: "Referee crew: flag tendency and bias"
        },
        weather: {
            tilt: describeEdge(factors.weatherEdgeForDog),
            text: "Weather conditions: impact on playstyle"
        },
        rb: {
            tilt: describeEdge(factors.rbEdgeForDog),
            text: "RB outlook: ground game environment"
        },
        wrCb: {
            tilt: describeEdge(factors.wrCbEdgeForDog),
            text: "WR/CB matchups: receiving corps vs coverage"
        },
        wrCbArchetype: {
            tilt: describeEdge(factors.wrCbArchetypeEdgeForDog),
            text: "WR/CB archetypes: specific body type & skill matchups"
        },
        redZone: {
            tilt: describeEdge(factors.redZoneEdgeForDog),
            text: "Red zone finishing: TD conversion vs resistance"
        },
        specialTeams: {
            tilt: describeEdge(factors.specialTeamsVolatilityForDog),
            text: "Special teams volatility: chaos and swing plays"
        },
        gameState: {
            tilt: describeEdge(factors.gameStateEdgeForDog),
            text: "Game script: expected flow and pace"
        },
        momentum: {
            tilt: describeEdge(factors.momentumEdgeForDog),
            text: "Momentum: form and pressure handling"
        },
        passRush: {
            tilt: describeEdge(factors.passRushEdgeForDog),
            text: "Pass rush vs protection: comfort in the pocket"
        }
    };
}
}),
"[project]/apps/engine/src/metrics/wrCbArchetypeMatchups.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeWrCbArchetypeEdgeForSide",
    ()=>computeWrCbArchetypeEdgeForSide
]);
function normalizeToUnitRange(value, min, max) {
    const clamped = Math.max(min, Math.min(max, value));
    const normalized = (clamped - min) / (max - min); // 0–1
    return normalized * 2 - 1; // -1 to 1
}
/**
 * Base archetype synergy/mismatch matrix.
 * Returns a base score in [-1, 1] where positive favors WR, negative favors CB.
 */ function archetypeBaseScore(wr, cb) {
    const wa = wr.archetype;
    const ca = cb.archetype;
    // Base matchup scores based on archetype interactions
    if (wa === "bigBodyX" && ca === "pressBoundary") return 0.1; // physical vs physical = slight lean to CB
    if (wa === "bigBodyX" && ca === "offZone") return 0.4; // big body kills soft zones on in-breakers
    if (wa === "speedZ" && ca === "offZone") return 0.3; // free releases vs cushion
    if (wa === "speedZ" && ca === "matchMan") return -0.2; // if CB can run, this is harder
    if (wa === "slotQuick" && ca === "slotNickel") return -0.1; // nickel is built for this
    if (wa === "slotQuick" && ca === "offZone") return 0.3; // space underneath zones
    if (wa === "possession" && ca === "pressBoundary") return 0.0; // wash
    if (wa === "fieldStretcher" && ca === "safetyHybrid") return -0.3; // safety help over top
    if (wa === "gadget" && ca === "offZone") return 0.2;
    if (wa === "gadget" && ca === "slotNickel") return 0.0;
    return 0.0; // neutral default
}
/**
 * Trait mismatch scoring based on physical and skill differentials.
 * Returns a score in roughly [-1, 1] where positive favors WR.
 */ function traitMismatchScore(wr, cb, coverage) {
    const w = wr.traits;
    const c = cb.traits;
    // Basic trait diffs
    const sizeDiff = w.size - c.size; // positive = WR bigger
    const speedDiff = w.speed - c.speed;
    const quickDiff = w.shortAreaQuickness - c.shortAreaQuickness;
    const routeVsZone = w.routeCraft - c.zoneInstincts;
    const contestedVsPhysical = w.contestedCatch - c.physicality;
    const yakVsTackle = w.yak - c.physicality;
    const { manRate, zoneRate, pressRate } = coverage;
    // Heuristic weighting: emphasize different traits in different coverages
    let score = 0;
    // Man coverage: speed & quicks matter
    score += manRate * (0.4 * speedDiff + 0.4 * quickDiff + 0.2 * contestedVsPhysical);
    // Zone coverage: route craft and finding space
    score += zoneRate * (0.5 * routeVsZone + 0.3 * yakVsTackle + 0.2 * sizeDiff);
    // Press: size + physicality interaction
    score += pressRate * (0.4 * sizeDiff + 0.3 * quickDiff + 0.3 * contestedVsPhysical);
    // Clamp to reasonable band
    if (score > 1.0) score = 1.0;
    if (score < -1.0) score = -1.0;
    return score;
}
/**
 * Combine archetype base and trait mismatch into a single matchup score.
 */ function rawWrVsCbMatchupScore(wr, cb, coverage) {
    const base = archetypeBaseScore(wr, cb); // [-1, 1]
    const traits = traitMismatchScore(wr, cb, coverage); // [-1, 1]
    // blend: traits carry more weight, archetype is bias
    let combined = 0.6 * traits + 0.4 * base;
    // soft clamp bigger band, we'll normalize later
    if (combined > 1.5) combined = 1.5;
    if (combined < -1.5) combined = -1.5;
    return combined;
}
/**
 * Get likely corner matchups for a given WR based on alignment.
 */ function getLikelyCornersForWr(wr, corners) {
    const alignment = wr.primaryAlignment;
    let candidates = corners;
    if (alignment === "boundary") {
        candidates = corners.filter((c)=>c.primaryAlignment === "boundary" || c.primaryAlignment === "travel");
    } else if (alignment === "slot") {
        candidates = corners.filter((c)=>c.primaryAlignment === "slot" || c.primaryAlignment === "travel");
    } else if (alignment === "field") {
        candidates = corners.filter((c)=>c.primaryAlignment === "field" || c.primaryAlignment === "travel");
    }
    if (candidates.length === 0) {
        candidates = corners; // fall back to whole room
    }
    const totalSnapShare = candidates.reduce((sum, c)=>sum + (c.snapShareWeight || 0), 0) || 1;
    return candidates.map((c)=>({
            cb: c,
            weight: (c.snapShareWeight || 0) / totalSnapShare || 1 / candidates.length
        }));
}
function computeWrCbArchetypeEdgeForSide(input) {
    const { receivers, corners, coverage, passProtectionReliability = 0.5 } = input;
    if (receivers.length === 0 || corners.length === 0) {
        return {
            edgeScore: 0,
            primaryExploitableMatchups: [],
            primaryLockdownRisks: []
        };
    }
    let weightedSum = 0;
    let weightTotal = 0;
    const matchupDetails = [];
    for (const wr of receivers){
        const wrWeight = wr.targetShareWeight || 0;
        if (wrWeight <= 0) continue;
        const cbCandidates = getLikelyCornersForWr(wr, corners);
        for (const { cb, weight: cbWeight } of cbCandidates){
            const pairScore = rawWrVsCbMatchupScore(wr, cb, coverage);
            const combinedWeight = wrWeight * cbWeight;
            weightedSum += pairScore * combinedWeight;
            weightTotal += combinedWeight;
            matchupDetails.push({
                wrName: wr.name,
                wrArchetype: wr.archetype,
                cbName: cb.name,
                cbArchetype: cb.archetype,
                score: pairScore
            });
        }
    }
    if (weightTotal === 0) {
        return {
            edgeScore: 0,
            primaryExploitableMatchups: [],
            primaryLockdownRisks: []
        };
    }
    let avgScore = weightedSum / weightTotal; // roughly in [-1.5, 1.5]
    // Contextual scaling: better pass pro means WR edges matter more
    const scaling = 0.6 + 0.4 * passProtectionReliability; // 0.6–1.0
    avgScore *= scaling;
    // Normalize to [-1, 1]
    const edgeScore = normalizeToUnitRange(avgScore, -1.5, 1.5);
    // Extract top exploitable & lockdown matchups
    matchupDetails.sort((a, b)=>b.score - a.score);
    const primaryExploitableMatchups = matchupDetails.filter((m)=>m.score > 0.2).slice(0, 3).map((m)=>`${m.wrName} (${m.wrArchetype}) vs ${m.cbName} (${m.cbArchetype}) ~ ${m.score.toFixed(2)}`);
    const primaryLockdownRisks = matchupDetails.filter((m)=>m.score < -0.2).slice(-3) // but list lowest scores
    .map((m)=>`${m.wrName} (${m.wrArchetype}) vs ${m.cbName} (${m.cbArchetype}) ~ ${m.score.toFixed(2)}`);
    return {
        edgeScore,
        primaryExploitableMatchups,
        primaryLockdownRisks
    };
}
}),
"[project]/apps/engine/src/metrics/passRushDeceptionProtectionMismatch.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computePassRushDeceptionProtectionEdgeForSide",
    ()=>computePassRushDeceptionProtectionEdgeForSide
]);
/**
 * Compute how nasty/complex the defensive deception package is.
 * Returns score in [0, 1] where higher = more deceptive.
 */ function computeDefenseDeceptionScore(d) {
    const { deceptionComplexity, stuntTwistRate, simulatedPressureRate, mugLookRate, disguiseFrequency, frontMultiplicity, blitzRate, deceptionExecutionQuality } = d;
    // Complexity & execution are the backbone
    let score = 0.2 * deceptionComplexity + 0.15 * stuntTwistRate + 0.15 * simulatedPressureRate + 0.1 * mugLookRate + 0.15 * disguiseFrequency + 0.1 * frontMultiplicity + 0.05 * blitzRate + 0.1 * deceptionExecutionQuality;
    if (score < 0) score = 0;
    if (score > 1) score = 1;
    return score;
}
/**
 * Compute how well the offensive line handles complex pressure packages.
 * Returns score in [0, 1] where higher = better handling.
 */ function computeOffenseProtectionHandlingScore(o) {
    const { basePassProtectionGrade, stuntPickupGrade, simulatedPressureHandling, blitzPickupGrade, mugLookHandling, frontMultiplicityComfort, communicationGrade, protectionRuleFlexibility } = o;
    let score = 0.2 * basePassProtectionGrade + 0.15 * stuntPickupGrade + 0.15 * simulatedPressureHandling + 0.1 * blitzPickupGrade + 0.1 * mugLookHandling + 0.1 * frontMultiplicityComfort + 0.1 * communicationGrade + 0.1 * protectionRuleFlexibility;
    if (score < 0) score = 0;
    if (score > 1) score = 1;
    return score;
}
/**
 * Compute contextual adjustment based on QB/OC/tempo/noise.
 * Returns adjustment in [-0.2, +0.2].
 */ function computeContextAdjustment(ctx) {
    const { qbVsPressureExperience, qbHotRouteMastery, ocPressurePlanQuality, tempoOffense, crowdNoiseAgainstOffense } = ctx;
    // Base support from QB/OC/tempo in [0, ~0.27]
    let support = 0.07 * qbVsPressureExperience + 0.07 * qbHotRouteMastery + 0.08 * ocPressurePlanQuality + 0.05 * tempoOffense;
    // Noise penalty in [-0.2, 0]
    const noisePenalty = -0.2 * crowdNoiseAgainstOffense;
    const total = support + noisePenalty;
    // clamp to [-0.2, 0.2]
    if (total > 0.2) return 0.2;
    if (total < -0.2) return -0.2;
    return total;
}
/**
 * Build list of offensive advantages when edge is positive.
 */ function buildAdvantages(d, o, ctx, edgeScore) {
    const reasons = [];
    if (edgeScore > 0.15) {
        if (o.stuntPickupGrade > d.stuntTwistRate + 0.2) {
            reasons.push("OL handles stunts/twists better than defense executes them.");
        }
        if (o.simulatedPressureHandling > d.simulatedPressureRate + 0.2) {
            reasons.push("Offense is comfortable vs simulated pressures/creepers.");
        }
        if (o.communicationGrade > 0.7 && ctx.crowdNoiseAgainstOffense < 0.5) {
            reasons.push("Strong OL communication and manageable noise environment.");
        }
        if (ctx.qbVsPressureExperience > 0.7) {
            reasons.push("Experienced QB vs pressure reduces deception impact.");
        }
        if (ctx.ocPressurePlanQuality > 0.7) {
            reasons.push("OC has strong built-in answers vs pressure.");
        }
    }
    return reasons.slice(0, 3);
}
/**
 * Build list of risks when edge is negative.
 */ function buildRisks(d, o, ctx, edgeScore) {
    const reasons = [];
    if (edgeScore < -0.15) {
        if (d.simulatedPressureRate > o.simulatedPressureHandling + 0.2) {
            reasons.push("Defense leans on simulated pressures OL has struggled with.");
        }
        if (d.mugLookRate > o.mugLookHandling + 0.2) {
            reasons.push("Mug looks and sugar fronts may stress protection IDs.");
        }
        if (d.frontMultiplicity > o.frontMultiplicityComfort + 0.2) {
            reasons.push("Multiple defensive fronts vs limited OL comfort.");
        }
        if (ctx.crowdNoiseAgainstOffense > 0.6 && o.communicationGrade < 0.6) {
            reasons.push("High noise + shaky communication may cause busts.");
        }
        if (ctx.qbVsPressureExperience < 0.4) {
            reasons.push("Inexperienced QB vs complex pressure packages.");
        }
    }
    return reasons.slice(0, 3);
}
function computePassRushDeceptionProtectionEdgeForSide(input) {
    const { defenseDeception, offenseProtection, context } = input;
    const defenseScore = computeDefenseDeceptionScore(defenseDeception);
    const offenseScore = computeOffenseProtectionHandlingScore(offenseProtection);
    const contextAdj = computeContextAdjustment(context);
    // Offense perspective: higher offenseScore vs defenseScore is good
    let raw = offenseScore - defenseScore; // roughly [-1, 1]
    raw += contextAdj; // small shift based on QB/OC/noise
    // Hard clamp to [-1, 1]
    if (raw > 1) raw = 1;
    if (raw < -1) raw = -1;
    // Build reasons
    const primaryAdvantages = buildAdvantages(defenseDeception, offenseProtection, context, raw);
    const primaryRisks = buildRisks(defenseDeception, offenseProtection, context, raw);
    return {
        edgeScore: raw,
        primaryAdvantages,
        primaryRisks
    };
}
}),
"[project]/apps/engine/src/metrics/schemeStressors.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeSchemeStressorsEdgeForSide",
    ()=>computeSchemeStressorsEdgeForSide
]);
/**
 * Compute contribution for a single dimension.
 * Returns value in [-1, 1] where:
 *  - Positive = offense feature exploits defense vulnerability
 *  - Negative = defense is comfortable vs this feature
 */ function computeDimensionContribution(offenseValue, defenseVuln) {
    // If offense uses this feature heavily AND defense is vulnerable to it = positive edge
    // If offense uses this feature heavily BUT defense is not vulnerable = neutral/negative
    // If offense doesn't use this feature much = near neutral regardless of defense
    // Interaction term: high offense usage * high defense vulnerability = stress
    const stressLevel = offenseValue * defenseVuln;
    // Comfort level: high offense usage * low defense vulnerability = defense comfort
    const comfortLevel = offenseValue * (1 - defenseVuln);
    // Net contribution: stress - comfort
    let contribution = stressLevel - comfortLevel;
    // Normalize to [-1, 1] range
    // When offenseValue = 1, defenseVuln = 1: stress = 1, comfort = 0, contribution = 1
    // When offenseValue = 1, defenseVuln = 0: stress = 0, comfort = 1, contribution = -1
    // When offenseValue = 0: stress = 0, comfort = 0, contribution = 0
    if (contribution > 1) contribution = 1;
    if (contribution < -1) contribution = -1;
    return contribution;
}
/**
 * Build the 12 dimensions for scheme stressor analysis.
 * Weights must sum to 1.0.
 */ function buildDimensions() {
    return [
        {
            name: "Tempo Stress",
            offenseFeature: "tempoFrequency",
            defenseVulnerability: "vsTempoVulnerability",
            weight: 0.12,
            description: "No-huddle pace vs defense's ability to substitute and communicate"
        },
        {
            name: "RPO Threat",
            offenseFeature: "rpoUsage",
            defenseVulnerability: "vsRpoVulnerability",
            weight: 0.10,
            description: "RPO usage vs defense's ability to read and react"
        },
        {
            name: "Play Action",
            offenseFeature: "playActionRate",
            defenseVulnerability: "vsPlayActionVulnerability",
            weight: 0.09,
            description: "PA frequency vs defense's eye discipline and LB/safety bite rate"
        },
        {
            name: "Motion Complexity",
            offenseFeature: "motionUsage",
            defenseVulnerability: "vsMotionVulnerability",
            weight: 0.10,
            description: "Motion frequency vs defense's communication and adjustment quality"
        },
        {
            name: "Formation Variety",
            offenseFeature: "formationVariety",
            defenseVulnerability: "vsFormationVarietyVulnerability",
            weight: 0.08,
            description: "Formation diversity vs defense's recognition and pre-snap adjustment"
        },
        {
            name: "Formation Width",
            offenseFeature: "formationWidth",
            defenseVulnerability: "vsWideFormationsVulnerability",
            weight: 0.09,
            description: "Spread formations vs defense's space coverage ability"
        },
        {
            name: "Heavy Personnel",
            offenseFeature: "heavyPersonnelRate",
            defenseVulnerability: "vsHeavyPersonnelVulnerability",
            weight: 0.08,
            description: "Heavy personnel usage vs defense's run defense in tight formations"
        },
        {
            name: "Light Personnel",
            offenseFeature: "lightPersonnelRate",
            defenseVulnerability: "vsLightPersonnelVulnerability",
            weight: 0.08,
            description: "Light personnel usage vs defense's space coverage in nickel/dime"
        },
        {
            name: "Scheme Creativity",
            offenseFeature: "schemeCreativity",
            defenseVulnerability: "vsCreativeSchemeVulnerability",
            weight: 0.10,
            description: "Offensive innovation vs defense's ability to handle exotic concepts"
        },
        {
            name: "Offensive Discipline",
            offenseFeature: "executionDiscipline",
            defenseVulnerability: "disciplineGrade",
            weight: 0.06,
            description: "Offensive execution vs defensive discipline (inverse relationship)"
        },
        {
            name: "Gameplan Quality Gap",
            offenseFeature: "schemeCreativity",
            defenseVulnerability: "gameplanQuality",
            weight: 0.05,
            description: "Offensive scheme quality vs defensive preparation quality (inverse)"
        },
        {
            name: "Communication Battle",
            offenseFeature: "motionUsage",
            defenseVulnerability: "communicationGrade",
            weight: 0.05,
            description: "Offensive pre-snap complexity vs defensive communication (inverse)"
        }
    ];
}
/**
 * Apply structural adaptability dampener.
 * A high-adaptability DC can partially neutralize scheme advantages.
 */ function applyStructuralAdaptability(rawEdge, dcAdaptability) {
    // dcAdaptability in [0, 1]
    // High adaptability (e.g., 0.9) should dampen the edge significantly
    // Low adaptability (e.g., 0.2) should barely dampen
    // Dampening factor: reduce the raw edge by up to 30% based on adaptability
    const dampenFactor = 1 - 0.3 * dcAdaptability;
    return rawEdge * dampenFactor;
}
/**
 * Build list of primary stressors (when edge is positive).
 */ function buildStressorsReasons(dimensions, offense, defense, edgeScore) {
    const reasons = [];
    if (edgeScore > 0.15) {
        for (const dim of dimensions){
            const offVal = offense[dim.offenseFeature];
            const defVuln = defense[dim.defenseVulnerability];
            // Stressor: high offense usage AND high defense vulnerability
            if (offVal > 0.65 && defVuln > 0.65) {
                reasons.push(`${dim.name}: ${dim.description} (O: ${offVal.toFixed(2)}, D vuln: ${defVuln.toFixed(2)})`);
            }
        }
    }
    return reasons.slice(0, 3);
}
/**
 * Build list of comfort zones (when edge is negative).
 */ function buildComfortReasons(dimensions, offense, defense, edgeScore) {
    const reasons = [];
    if (edgeScore < -0.15) {
        for (const dim of dimensions){
            const offVal = offense[dim.offenseFeature];
            const defVuln = defense[dim.defenseVulnerability];
            // Comfort zone: high offense usage BUT low defense vulnerability
            if (offVal > 0.65 && defVuln < 0.35) {
                reasons.push(`${dim.name}: Defense handles this well (O: ${offVal.toFixed(2)}, D vuln: ${defVuln.toFixed(2)})`);
            }
            // Or: offense doesn't use this much, so defense's weakness doesn't matter
            if (offVal < 0.35 && defVuln > 0.65) {
                reasons.push(`${dim.name}: Offense doesn't exploit this vulnerability (O: ${offVal.toFixed(2)}, D vuln: ${defVuln.toFixed(2)})`);
            }
        }
    }
    return reasons.slice(0, 3);
}
function computeSchemeStressorsEdgeForSide(input) {
    const { offensiveScheme, defensiveVulnerability } = input;
    const dimensions = buildDimensions();
    // Compute weighted sum of all dimension contributions
    let rawScore = 0;
    for (const dim of dimensions){
        const offVal = offensiveScheme[dim.offenseFeature];
        const defVuln = defensiveVulnerability[dim.defenseVulnerability];
        const contribution = computeDimensionContribution(offVal, defVuln);
        rawScore += contribution * dim.weight;
    }
    // Apply structural adaptability dampener
    const dcAdaptability = defensiveVulnerability.structuralAdaptability;
    let adjustedScore = applyStructuralAdaptability(rawScore, dcAdaptability);
    // Clamp to [-1, 1]
    if (adjustedScore > 1) adjustedScore = 1;
    if (adjustedScore < -1) adjustedScore = -1;
    // Build reasons
    const primaryStressors = buildStressorsReasons(dimensions, offensiveScheme, defensiveVulnerability, adjustedScore);
    const primaryComfortZones = buildComfortReasons(dimensions, offensiveScheme, defensiveVulnerability, adjustedScore);
    return {
        edgeScore: adjustedScore,
        primaryStressors,
        primaryComfortZones
    };
}
}),
"[project]/apps/engine/src/metrics/redZoneFinishing.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeRedZoneFinishingEdgeForSide",
    ()=>computeRedZoneFinishingEdgeForSide
]);
/**
 * Clamp a value to a range.
 */ function clamp(value, min, max) {
    if (value < min) return min;
    if (value > max) return max;
    return value;
}
/**
 * Compute offensive red zone finishing score.
 * Returns score in [0, 1] where higher = better RZ finishing ability.
 */ function computeOffenseRedZoneScore(o) {
    const { redZoneTdRate, redZoneScoringRate, powerRunSuccessRate, redZoneRunRate, qbDesignedRunThreatRz, qbScrambleThreatRz, redZonePassRate, playActionRzRate, contestedCatchThreatRz, tightWindowAccuracyRz, redZoneTurnoverRate, redZonePenaltyRate, redZonePlayCallingAggressiveness } = o;
    // Outcomes: 40%
    let score = 0.25 * redZoneTdRate + 0.15 * redZoneScoringRate;
    // Run / QB: 25%
    const runBlend = 0.5 * powerRunSuccessRate + 0.25 * qbDesignedRunThreatRz + 0.25 * qbScrambleThreatRz;
    score += 0.25 * runBlend;
    // Pass / contested: 25%
    const passBlend = 0.4 * tightWindowAccuracyRz + 0.3 * contestedCatchThreatRz + 0.2 * playActionRzRate + 0.1 * redZonePassRate;
    score += 0.25 * passBlend;
    // Process / discipline: 10%
    const turnoversPenalty = redZoneTurnoverRate; // 0–1 bad
    const penaltiesPenalty = redZonePenaltyRate; // 0–1 bad
    const aggressivenessBonus = redZonePlayCallingAggressiveness; // 0–1 good (balanced, not stupid)
    score += 0.05 * aggressivenessBonus;
    score -= 0.03 * turnoversPenalty;
    score -= 0.02 * penaltiesPenalty;
    score = clamp(score, 0, 1);
    return score;
}
/**
 * Compute defensive red zone resistance score.
 * Returns score in [0, 1] where higher = better RZ defense.
 */ function computeDefenseRedZoneScore(d) {
    const { redZoneTdRateAllowed, redZoneScoringRateAllowed, redZoneRunStuffRate, shortYardageSuccessAllowed, coverageTightnessRz, redZonePressureRate, redZoneBlitzRate, disruptivePlayRateRz, redZoneExplosivesAllowedRate, redZonePenaltyRateDefense, assignmentBustRateRz, goalLineFrontQuality } = d;
    // Convert allowed measures into strength (lower allowed → higher strength)
    const tdPrevention = 1 - redZoneTdRateAllowed;
    const scorePrevention = 1 - redZoneScoringRateAllowed;
    const shortYardageDefense = 1 - shortYardageSuccessAllowed;
    const explosivesPrevention = 1 - redZoneExplosivesAllowedRate;
    // Outcome-level: 40%
    let score = 0.2 * tdPrevention + 0.2 * scorePrevention;
    // Run vs pass structure: 35%
    const runBlend = 0.3 * redZoneRunStuffRate + 0.3 * shortYardageDefense + 0.2 * goalLineFrontQuality + 0.2 * redZoneBlitzRate;
    const passBlend = 0.4 * coverageTightnessRz + 0.3 * redZonePressureRate + 0.3 * disruptivePlayRateRz;
    score += 0.2 * runBlend;
    score += 0.15 * passBlend;
    // Discipline / no free points: 25%
    const disciplinePenalty = 0.5 * redZonePenaltyRateDefense + 0.5 * assignmentBustRateRz;
    // lower disciplinePenalty is good
    const disciplineScore = 1 - disciplinePenalty; // 0–1
    score += 0.15 * disciplineScore;
    score += 0.1 * explosivesPrevention;
    score = clamp(score, 0, 1);
    return score;
}
/**
 * Compute context adjustment based on kicker, 4th-down aggression, noise, weather.
 * Returns adjustment in [-0.2, +0.2].
 */ function computeRedZoneContextAdjustment(ctx, offenseScore, defenseScore) {
    const { kickerReliability, fourthDownAggressiveness, crowdNoiseAgainstOffense, weatherKickingImpact } = ctx;
    let adj = 0;
    // Kicker context:
    // good kicker is a small positive unless weather is awful
    const effectiveKicker = kickerReliability * (1 - 0.5 * weatherKickingImpact);
    adj += 0.05 * (effectiveKicker - 0.5); // in roughly [-0.025, 0.025]
    // Fourth-down aggression:
    // if offenseScore > defenseScore (O edge), aggression is a small positive
    // if defenseScore > offenseScore (D edge), aggression can backfire (negative)
    const matchupDelta = offenseScore - defenseScore;
    const aggressionImpact = fourthDownAggressiveness - 0.5; // [-0.5, 0.5]
    if (Math.abs(aggressionImpact) > 0.05) {
        if (matchupDelta > 0.1) {
            adj += 0.07 * aggressionImpact; // lean positive when O edge
        } else if (matchupDelta < -0.1) {
            adj -= 0.07 * aggressionImpact; // aggression into bad matchup is risky
        }
    }
    // Noise always hurts offense execution in RZ
    adj -= 0.1 * crowdNoiseAgainstOffense; // in [-0.1, 0]
    // clamp adjustment
    return clamp(adj, -0.2, 0.2);
}
/**
 * Build list of offensive advantages when edge is positive.
 */ function buildRedZoneAdvantages(o, d, ctx, edgeScore) {
    if (edgeScore <= 0.15) return [];
    const reasons = [];
    if (o.redZoneTdRate > 0.65 && d.redZoneTdRateAllowed > 0.5) {
        reasons.push("Offense finishes drives with a high TD rate vs a leaky red zone defense.");
    }
    if (o.powerRunSuccessRate > 0.7 && 1 - d.shortYardageSuccessAllowed < 0.6) {
        reasons.push("Strong power run game vs vulnerable short-yardage defense.");
    }
    if (o.contestedCatchThreatRz > 0.7 && d.coverageTightnessRz < 0.6) {
        reasons.push("Elite contested catch weapons vs beatable tight-space coverage.");
    }
    if (o.redZoneTurnoverRate < 0.2 && d.disruptivePlayRateRz < 0.5) {
        reasons.push("Low turnover tendency vs modest disruptive play rate.");
    }
    if (ctx.kickerReliability > 0.7) {
        reasons.push("Reliable kicker secures points on stalled drives.");
    }
    return reasons.slice(0, 3);
}
/**
 * Build list of risks when edge is negative.
 */ function buildRedZoneRisks(o, d, ctx, edgeScore) {
    if (edgeScore >= -0.15) return [];
    const reasons = [];
    if (o.redZoneTdRate < 0.5 && d.redZoneTdRateAllowed < 0.5) {
        reasons.push("Offense has struggled to convert TDs vs a strong red zone defense.");
    }
    if (o.powerRunSuccessRate < 0.5 && 1 - d.shortYardageSuccessAllowed > 0.7) {
        reasons.push("Weak short-yardage run game vs stout goal line front.");
    }
    if (o.tightWindowAccuracyRz < 0.5 && d.coverageTightnessRz > 0.7) {
        reasons.push("Limited tight-window accuracy vs suffocating RZ coverage.");
    }
    if (o.redZoneTurnoverRate > 0.25 && d.disruptivePlayRateRz > 0.6) {
        reasons.push("Turnover risk elevated vs highly disruptive RZ defense.");
    }
    if (ctx.crowdNoiseAgainstOffense > 0.6) {
        reasons.push("High crowd noise may cause communication issues and penalties.");
    }
    return reasons.slice(0, 3);
}
function computeRedZoneFinishingEdgeForSide(input) {
    const { offenseRz, defenseRz, context } = input;
    const offenseScore = computeOffenseRedZoneScore(offenseRz);
    const defenseScore = computeDefenseRedZoneScore(defenseRz);
    let edge = offenseScore - defenseScore; // [-1,1] rough
    const ctxAdj = computeRedZoneContextAdjustment(context, offenseScore, defenseScore);
    edge += ctxAdj;
    edge = clamp(edge, -1, 1);
    const primaryAdvantages = buildRedZoneAdvantages(offenseRz, defenseRz, context, edge);
    const primaryRisks = buildRedZoneRisks(offenseRz, defenseRz, context, edge);
    return {
        edgeScore: edge,
        primaryAdvantages,
        primaryRisks
    };
}
}),
"[project]/apps/engine/src/metrics/clockControlPaceDistortion.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeClockControlPaceEdgeForSide",
    ()=>computeClockControlPaceEdgeForSide
]);
/**
 * Compute offensive clock/pace control score.
 * Returns score in [0, 1] where higher = better ability to dictate tempo.
 */ function computeOffenseClockPaceScore(o) {
    const { baselineTempo, tempoFlexibility, runRateNeutral, earlyDownSuccessRate, runRateWhenLeading, fourMinuteOffenseEffectiveness, explosiveRateWhenLeading, passRateWhenTrailing, twoMinuteOffenseEffectiveness, comebackExplosivePassRate, thirdDownConversionRate, averageDriveLengthPlays, penaltyRatePaceSituations } = o;
    let score = 0;
    // Baseline + flexibility: 25%
    const baselineControl = 0.5 * tempoFlexibility + // being able to change tempo is huge
    0.3 * earlyDownSuccessRate + 0.2 * thirdDownConversionRate;
    score += 0.25 * baselineControl;
    // Clock bleed with lead (4-min): 30%
    const fourMinBlend = 0.4 * fourMinuteOffenseEffectiveness + 0.25 * runRateWhenLeading + 0.2 * averageDriveLengthPlays + 0.15 * explosiveRateWhenLeading; // still scoring while bleeding is ideal
    score += 0.30 * fourMinBlend;
    // Comeback / pace up (2-min): 30%
    const twoMinBlend = 0.35 * twoMinuteOffenseEffectiveness + 0.25 * passRateWhenTrailing + 0.25 * comebackExplosivePassRate + 0.15 * baselineTempo; // high baseline tempo helps here
    score += 0.30 * twoMinBlend;
    // Sloppiness penalty: 15%
    const sloppyPenalty = penaltyRatePaceSituations; // 0–1 bad
    score -= 0.15 * sloppyPenalty;
    // Clamp
    if (score < 0) score = 0;
    if (score > 1) score = 1;
    return score;
}
/**
 * Compute defensive pace resistance score.
 * Returns score in [0, 1] where higher = better at resisting pace/clock manipulation.
 */ function computeDefensePaceResistanceScore(d) {
    const { conditioningIndex, depthQualityFrontSeven, depthQualitySecondary, substitutionReliability, longDriveSuccessRateAllowed, fourMinuteDefenseQuality, vsTempoVulnerability, bustRateVsTempo, explosiveAllowedVsTempo, preventDefenseQuality, twoMinuteDefenseQuality } = d;
    let score = 0;
    // Conditioning / depth / subs: 35%
    const depthBlend = 0.35 * conditioningIndex + 0.25 * depthQualityFrontSeven + 0.20 * depthQualitySecondary + 0.20 * substitutionReliability;
    score += 0.35 * depthBlend;
    // Against slow bleed (long drives, 4-min): 30%
    const longDriveDefense = 1 - longDriveSuccessRateAllowed; // lower allowed success = stronger
    const fourMinBlend = 0.6 * fourMinuteDefenseQuality + 0.4 * longDriveDefense;
    score += 0.30 * fourMinBlend;
    // Against tempo / comeback: 35%
    const tempoVuln = vsTempoVulnerability; // 0–1 bad
    const tempoBusts = bustRateVsTempo; // 0–1 bad
    const tempoExplosives = explosiveAllowedVsTempo; // 0–1 bad
    const tempoDefense = 0.4 * preventDefenseQuality + 0.3 * twoMinuteDefenseQuality + 0.3 * (1 - (tempoVuln * 0.4 + tempoBusts * 0.3 + tempoExplosives * 0.3));
    score += 0.35 * tempoDefense;
    // Clamp
    if (score < 0) score = 0;
    if (score > 1) score = 1;
    return score;
}
/**
 * Compute context adjustment based on script role (fav/dog), total, noise.
 * Returns adjustment in [-0.2, +0.2].
 */ function computeClockControlContextAdjustment(ctx, offenseScore, defenseScore) {
    const { spreadFavorite, spreadMagnitude, totalPointsExpectation, homeOffense, crowdNoiseAgainstOffense } = ctx;
    let adj = 0;
    // Script weight
    const scriptEdge = offenseScore - defenseScore;
    // If favorite and good at slow/bleed, small positive bump.
    if (spreadFavorite && spreadMagnitude > 0.3 && scriptEdge > 0) {
        // favorites that can control clock in a lower-total game get extra credit
        const lowTotalFactor = 1 - totalPointsExpectation; // 0–1
        adj += 0.1 * lowTotalFactor * spreadMagnitude;
    }
    // If dog and good at pace/comeback, could slightly boost:
    if (!spreadFavorite && spreadMagnitude > 0.3 && scriptEdge > 0) {
        // high total game helps dogs with pace control
        const highTotalFactor = totalPointsExpectation; // 0–1
        adj += 0.1 * highTotalFactor * spreadMagnitude;
    }
    // Crowd noise against offense always slightly negative for changing tempo
    adj -= 0.08 * crowdNoiseAgainstOffense; // [-0.08, 0]
    // Small home comfort bump if home offense
    if (homeOffense) {
        adj += 0.03;
    }
    // clamp
    if (adj > 0.2) adj = 0.2;
    if (adj < -0.2) adj = -0.2;
    return adj;
}
/**
 * Build list of offensive advantages when edge is positive.
 */ function buildClockControlAdvantages(o, d, ctx, edgeScore) {
    if (edgeScore <= 0.15) return [];
    const reasons = [];
    if (o.fourMinuteOffenseEffectiveness > 0.7 && ctx.spreadFavorite) {
        reasons.push("Offense is strong in 4-minute situations, ideal for protecting a lead.");
    }
    if (o.twoMinuteOffenseEffectiveness > 0.7 && !ctx.spreadFavorite) {
        reasons.push("Elite two-minute offense gives comeback and pace-up potential.");
    }
    if (o.tempoFlexibility > 0.7) {
        reasons.push("High tempo flexibility allows shifting between grind and hurry-up.");
    }
    if (d.vsTempoVulnerability > 0.6 && o.baselineTempo > 0.6) {
        reasons.push("Fast baseline tempo exploits a defense vulnerable to pace.");
    }
    if (o.averageDriveLengthPlays > 0.7 && d.longDriveSuccessRateAllowed > 0.5) {
        reasons.push("Sustained drives stretch a defense that struggles on long possessions.");
    }
    return reasons.slice(0, 3);
}
/**
 * Build list of risks when edge is negative.
 */ function buildClockControlRisks(o, d, ctx, edgeScore) {
    if (edgeScore >= -0.15) return [];
    const reasons = [];
    if (o.fourMinuteOffenseEffectiveness < 0.5 && ctx.spreadFavorite) {
        reasons.push("Limited 4-minute offense may struggle to close out a lead.");
    }
    if (o.twoMinuteOffenseEffectiveness < 0.5 && !ctx.spreadFavorite) {
        reasons.push("Weak two-minute offense limits comeback potential.");
    }
    if (d.conditioningIndex > 0.7 && d.depthQualityFrontSeven > 0.7 && d.depthQualitySecondary > 0.7) {
        reasons.push("Well-conditioned, deep defense is hard to wear down with pace or long drives.");
    }
    if (d.fourMinuteDefenseQuality > 0.7 && ctx.spreadFavorite) {
        reasons.push("Defense excels at getting stops in clock-kill situations.");
    }
    if (d.twoMinuteDefenseQuality > 0.7 && !ctx.spreadFavorite) {
        reasons.push("Defense is strong in two-minute situations, hindering late comebacks.");
    }
    if (o.penaltyRatePaceSituations > 0.3) {
        reasons.push("High penalty rate when changing tempo undermines clock control.");
    }
    return reasons.slice(0, 3);
}
function computeClockControlPaceEdgeForSide(input) {
    const { offensePace, defensePace, context } = input;
    const offenseScore = computeOffenseClockPaceScore(offensePace);
    const defenseScore = computeDefensePaceResistanceScore(defensePace);
    let edge = offenseScore - defenseScore; // roughly [-1, 1]
    const ctxAdj = computeClockControlContextAdjustment(context, offenseScore, defenseScore);
    edge += ctxAdj;
    if (edge > 1) edge = 1;
    if (edge < -1) edge = -1;
    const primaryAdvantages = buildClockControlAdvantages(offensePace, defensePace, context, edge);
    const primaryRisks = buildClockControlRisks(offensePace, defensePace, context, edge);
    return {
        edgeScore: edge,
        primaryAdvantages,
        primaryRisks
    };
}
}),
"[project]/apps/engine/src/metrics/wrCbArchetypeMismatch.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeWrCbArchetypeMismatch",
    ()=>computeWrCbArchetypeMismatch
]);
/**
 * WR/CB Archetype Mismatch Module
 *
 * This module quantifies matchup advantages/disadvantages created by WR archetypes vs CB archetypes.
 * Positive values favor the WR, negative values favor the CB.
 */ // Archetype matchup matrix: [WR][CB] = coefficient (-1.0 to +1.0)
const ARCHETYPE_MATCHUP_MATRIX = {
    "speedster": {
        "press-man": 0.20,
        "off-man": 0.35,
        "match-zone": 0.10,
        "bail-deep": -0.25,
        "slot-shadow": 0.20,
        "physical-zone": 0.05
    },
    "technician": {
        "press-man": 0.25,
        "off-man": 0.10,
        "match-zone": 0.30,
        "bail-deep": 0.10,
        "slot-shadow": -0.10,
        "physical-zone": 0.20
    },
    "bully": {
        "press-man": 0.05,
        "off-man": 0.20,
        "match-zone": 0.15,
        "bail-deep": 0.30,
        "slot-shadow": -0.30,
        "physical-zone": 0.10
    },
    "slot-burner": {
        "press-man": -0.20,
        "off-man": 0.15,
        "match-zone": 0.05,
        "bail-deep": -0.10,
        "slot-shadow": 0.35,
        "physical-zone": -0.10
    },
    "contested": {
        "press-man": 0.10,
        "off-man": 0.10,
        "match-zone": -0.15,
        "bail-deep": 0.25,
        "slot-shadow": -0.25,
        "physical-zone": 0.40
    },
    "big-slot": {
        "press-man": -0.10,
        "off-man": 0.15,
        "match-zone": 0.10,
        "bail-deep": 0.05,
        "slot-shadow": 0.20,
        "physical-zone": 0.30
    },
    "deep-specialist": {
        "press-man": -0.10,
        "off-man": 0.30,
        "match-zone": -0.10,
        "bail-deep": -0.40,
        "slot-shadow": 0.10,
        "physical-zone": 0.00
    }
};
/**
 * Get matchup coefficient for a specific WR vs CB matchup
 */ function getMatchupCoefficient(wr, cb) {
    return ARCHETYPE_MATCHUP_MATRIX[wr][cb];
}
/**
 * Compute average matchup score for a WR room vs a CB room
 */ function computeRoomMatchupScore(wrRoom, cbRoom) {
    if (wrRoom.length === 0 || cbRoom.length === 0) {
        return 0;
    }
    let totalScore = 0;
    let count = 0;
    for (const wr of wrRoom){
        for (const cb of cbRoom){
            totalScore += getMatchupCoefficient(wr, cb);
            count++;
        }
    }
    return totalScore / count;
}
/**
 * Clamp value to range
 */ function clamp(value, min, max) {
    if (value < min) return min;
    if (value > max) return max;
    return value;
}
/**
 * Build reason strings for why a team has WR/CB advantage
 */ function buildReasons(wrRoom, cbRoom, score) {
    if (Math.abs(score) < 0.15) {
        return [];
    }
    const reasons = [];
    // Analyze dominant patterns
    const wrCounts = {};
    const cbCounts = {};
    for (const wr of wrRoom){
        wrCounts[wr] = (wrCounts[wr] || 0) + 1;
    }
    for (const cb of cbRoom){
        cbCounts[cb] = (cbCounts[cb] || 0) + 1;
    }
    // Find strongest individual matchups
    const strongMatchups = [];
    for (const wr of wrRoom){
        for (const cb of cbRoom){
            const coef = getMatchupCoefficient(wr, cb);
            if (score > 0 && coef > 0.15 || score < 0 && coef < -0.15) {
                strongMatchups.push({
                    wr,
                    cb,
                    coef
                });
            }
        }
    }
    // Sort by absolute coefficient value
    strongMatchups.sort((a, b)=>Math.abs(b.coef) - Math.abs(a.coef));
    // Generate reason strings from top matchups
    const seen = new Set();
    for (const matchup of strongMatchups.slice(0, 3)){
        const key = `${matchup.wr}-${matchup.cb}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (matchup.coef > 0.25) {
            reasons.push(`${matchup.wr} WRs have strong advantage vs ${matchup.cb} coverage`);
        } else if (matchup.coef > 0.15) {
            reasons.push(`${matchup.wr} WRs exploit ${matchup.cb} corners`);
        } else if (matchup.coef < -0.15) {
            reasons.push(`${matchup.cb} corners neutralize ${matchup.wr} threats`);
        }
    }
    return reasons.slice(0, 3);
}
function computeWrCbArchetypeMismatch(input) {
    const { favoriteWrRoom, favoriteCbRoom, dogWrRoom, dogCbRoom } = input;
    // Compute raw scores
    const favoriteRawScore = computeRoomMatchupScore(favoriteWrRoom, dogCbRoom);
    const dogRawScore = computeRoomMatchupScore(dogWrRoom, favoriteCbRoom);
    // Clamp to [-1, 1]
    const favoriteScore = clamp(favoriteRawScore, -1, 1);
    const dogScore = clamp(dogRawScore, -1, 1);
    // Compute advantages
    const advantageForFavorite = favoriteScore - dogScore;
    const advantageForDog = -advantageForFavorite;
    // Generate reasons
    const reasonsFavorite = buildReasons(favoriteWrRoom, dogCbRoom, favoriteScore);
    const reasonsDog = buildReasons(dogWrRoom, favoriteCbRoom, dogScore);
    return {
        favoriteScore,
        dogScore,
        advantageForFavorite,
        advantageForDog,
        reasonsFavorite,
        reasonsDog
    };
}
}),
"[project]/apps/engine/src/metrics/redZoneEdge.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeRedZoneEdgeForGame",
    ()=>computeRedZoneEdgeForGame
]);
/**
 * Compute offensive red zone score from profile
 */ function computeOffenseRzScore(o) {
    return 0.35 * o.runPush + 0.30 * o.condensedWrValue + 0.20 * o.teUtility + 0.15 * o.discipline;
}
/**
 * Compute defensive red zone score from profile
 */ function computeDefenseRzScore(d) {
    return 0.35 * d.gapIntegrity + 0.30 * d.rzPassContest + 0.20 * d.compressionSkill + 0.15 * d.stopRate;
}
/**
 * Clamp value to [-1, 1] range
 */ function clampToEdgeRange(x) {
    return Math.max(-1, Math.min(1, x));
}
/**
 * Build reason strings for favorite's red zone edge
 */ function buildRedZoneReasonsFavorite(params) {
    const reasons = [];
    const { favoriteOffScore, dogDefScore, favoriteOffense, dogDefense } = params;
    const gap = favoriteOffScore - dogDefScore;
    if (gap < 0.10) {
        return reasons; // No significant advantage
    }
    // Check specific component advantages
    if (favoriteOffense.runPush - dogDefense.gapIntegrity >= 0.15) {
        reasons.push("Favorite offense has superior run push in the red zone");
    }
    if (favoriteOffense.condensedWrValue >= 0.65 && dogDefense.rzPassContest <= 0.50) {
        reasons.push("Favorite WR/TE group excels in compressed space vs dog coverage");
    }
    if (favoriteOffense.teUtility >= 0.70) {
        reasons.push("Favorite TE group provides reliable red zone targets");
    }
    if (favoriteOffense.discipline >= 0.75 && dogDefense.stopRate <= 0.50) {
        reasons.push("Favorite avoids drive-killing penalties inside the 20");
    }
    return reasons.slice(0, 3);
}
/**
 * Build reason strings for dog's red zone edge
 */ function buildRedZoneReasonsDog(params) {
    const reasons = [];
    const { dogOffScore, favoriteDefScore, dogOffense, favoriteDefense } = params;
    const gap = dogOffScore - favoriteDefScore;
    if (gap < 0.10) {
        return reasons; // No significant advantage
    }
    // Check specific component advantages
    if (dogOffense.runPush - favoriteDefense.gapIntegrity >= 0.15) {
        reasons.push("Dog offense has superior run push in the red zone");
    }
    if (dogOffense.condensedWrValue >= 0.65 && favoriteDefense.rzPassContest <= 0.50) {
        reasons.push("Dog WR/TE group excels in compressed space vs favorite coverage");
    }
    if (dogOffense.teUtility >= 0.70) {
        reasons.push("Dog TE group provides reliable red zone targets");
    }
    if (dogOffense.discipline >= 0.75 && favoriteDefense.stopRate <= 0.50) {
        reasons.push("Dog avoids drive-killing penalties inside the 20");
    }
    // Defensive advantages
    if (favoriteDefense.gapIntegrity >= 0.70 && dogOffense.runPush <= 0.50) {
        reasons.push("Favorite defense struggles with gap integrity near the goal line");
    }
    if (favoriteDefense.rzPassContest <= 0.40) {
        reasons.push("Favorite secondary vulnerable to red zone throws");
    }
    return reasons.slice(0, 3);
}
function computeRedZoneEdgeForGame(params) {
    const favoriteOffScore = computeOffenseRzScore(params.favoriteOffense);
    const favoriteDefScore = computeDefenseRzScore(params.favoriteDefense);
    const dogOffScore = computeOffenseRzScore(params.dogOffense);
    const dogDefScore = computeDefenseRzScore(params.dogDefense);
    // Edge = offense score - opponent defense score
    const favoriteScore = clampToEdgeRange(favoriteOffScore - dogDefScore);
    const dogScore = clampToEdgeRange(dogOffScore - favoriteDefScore);
    const advantageForFavorite = favoriteScore - dogScore;
    const advantageForDog = dogScore - favoriteScore;
    const reasonsFavorite = buildRedZoneReasonsFavorite({
        favoriteOffScore,
        favoriteDefScore,
        dogOffScore,
        dogDefScore,
        favoriteOffense: params.favoriteOffense,
        favoriteDefense: params.favoriteDefense,
        dogOffense: params.dogOffense,
        dogDefense: params.dogDefense
    });
    const reasonsDog = buildRedZoneReasonsDog({
        favoriteOffScore,
        favoriteDefScore,
        dogOffScore,
        dogDefScore,
        favoriteOffense: params.favoriteOffense,
        favoriteDefense: params.favoriteDefense,
        dogOffense: params.dogOffense,
        dogDefense: params.dogDefense
    });
    return {
        favoriteScore,
        dogScore,
        advantageForFavorite,
        advantageForDog,
        reasonsFavorite,
        reasonsDog
    };
}
}),
"[project]/apps/engine/src/metrics/specialTeamsVolatility.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeSpecialTeamsVolatility",
    ()=>computeSpecialTeamsVolatility
]);
/**
 * Compute stability score: order, the enemy of volatility
 */ function computeStabilityScore(st) {
    return 0.30 * st.kickerStability + 0.25 * st.punterStability + 0.25 * st.coverageDiscipline - 0.20 * st.returnLiability;
}
/**
 * Compute chaos score: swing potential that widens variance
 */ function computeChaosScore(st) {
    return 0.45 * st.returnThreat + 0.35 * st.blockAndMuffRisk + 0.20 * st.returnLiability;
}
/**
 * Clamp value to [-1, 1] range
 */ function clampEdge(x) {
    return Math.max(-1, Math.min(1, x));
}
/**
 * Compute net chaos index for a team
 */ function computeNetChaosIndex(st) {
    const stability = computeStabilityScore(st);
    const chaos = computeChaosScore(st);
    const raw = chaos - stability; // more chaos vs order
    return clampEdge(raw);
}
/**
 * Build reason strings for special teams volatility
 */ function buildSpecialTeamsVolatilityReasons(params) {
    const reasons = [];
    const { favorite, dog, volatilityForDog } = params;
    // If volatility is near-neutral, provide a balanced reason
    if (Math.abs(volatilityForDog) < 0.05) {
        reasons.push("Special teams volatility is roughly balanced between both teams");
        return reasons;
    }
    // Dog advantages (positive volatilityForDog)
    if (volatilityForDog > 0) {
        if (dog.returnThreat - favorite.returnThreat >= 0.15) {
            reasons.push("Dog has a stronger return threat than the favorite");
        }
        if (favorite.returnLiability - dog.returnLiability >= 0.15) {
            reasons.push("Favorite's coverage unit has higher breakdown risk on returns");
        }
        if (dog.blockAndMuffRisk - favorite.blockAndMuffRisk >= 0.15) {
            reasons.push("Dog benefits from higher block/muff chaos on special teams");
        }
        if (favorite.coverageDiscipline - dog.coverageDiscipline >= 0.15) {
            reasons.push("Favorite's coverage discipline advantage is offset by dog's chaos potential");
        }
        if (dog.returnLiability < favorite.returnLiability && Math.abs(dog.returnLiability - favorite.returnLiability) >= 0.10) {
            reasons.push("Dog's return liability is lower than the favorite's, making chaos more favorable to the underdog");
        }
    }
    // Favorite advantages (negative volatilityForDog)
    if (volatilityForDog < 0) {
        if (favorite.kickerStability - dog.kickerStability >= 0.15 && favorite.punterStability - dog.punterStability >= 0.15) {
            reasons.push("Favorite's kicker and punter stability suppress special teams volatility");
        }
        if (favorite.returnThreat - dog.returnThreat >= 0.15) {
            reasons.push("Favorite has stronger return threat, chaos tilts their way");
        }
        if (favorite.coverageDiscipline - dog.coverageDiscipline >= 0.15) {
            reasons.push("Favorite's superior coverage discipline limits dog's chaos opportunities");
        }
        if (dog.returnLiability - favorite.returnLiability >= 0.15) {
            reasons.push("Dog's return coverage breakdowns favor the favorite");
        }
    }
    return reasons.slice(0, 4);
}
function computeSpecialTeamsVolatility(params) {
    const favoriteChaosIndex = computeNetChaosIndex(params.favorite);
    const dogChaosIndex = computeNetChaosIndex(params.dog);
    // Chaos advantage for the dog
    const rawVolatilityForDog = dogChaosIndex - favoriteChaosIndex;
    const volatilityForDog = clampEdge(rawVolatilityForDog);
    const reasons = buildSpecialTeamsVolatilityReasons({
        favorite: params.favorite,
        dog: params.dog,
        favoriteChaosIndex,
        dogChaosIndex,
        volatilityForDog
    });
    return {
        favoriteChaosIndex,
        dogChaosIndex,
        volatilityForDog,
        reasons
    };
}
}),
"[project]/apps/engine/src/utils/edge.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Shared utility functions for edge calculations in Pythia metrics.
 */ /**
 * Clamp a value to the edge range [-1, 1].
 * All upset risk factors must be clamped to this range before weighting.
 *
 * @param x - The value to clamp
 * @returns The clamped value in [-1, 1]
 */ __turbopack_context__.s([
    "clampEdge",
    ()=>clampEdge
]);
function clampEdge(x) {
    return Math.max(-1, Math.min(1, x));
}
}),
"[project]/apps/engine/src/metrics/spreadEdge.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeSpreadEdge",
    ()=>computeSpreadEdge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$utils$2f$edge$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/utils/edge.ts [app-route] (ecmascript)");
;
/**
 * Spread Edge Module
 *
 * Estimates how likely the favorite is to cover the spread.
 * Emphasizes stability, control, repeatability, and matchup leverage.
 * Excludes volatility/chaos factors that dominate upsetRisk.
 *
 * Philosophy:
 * - Where upsetRisk rewards volatility, spreadEdge rewards reliability
 * - Favorite-oriented (positive = favorite covers)
 * - Structural and script-fit factors dominate
 */ /**
 * Spread Edge Weights
 *
 * Category distribution:
 * - Macro Stability: 40% (trenches, pass protection, scheme, discipline)
 * - Drive Reliability: 35% (red zone, RB, WR/CB, game state)
 * - Game Control: 25% (clock control, weather stability)
 *
 * Total: 1.00
 */ const SPREAD_WEIGHTS = {
    // Macro Stability (0.40 total)
    TRENCHES: 0.15,
    PASS_PROTECTION: 0.10,
    SCHEME: 0.10,
    DISCIPLINE: 0.05,
    // Drive Reliability (0.35 total)
    RED_ZONE: 0.12,
    RB: 0.08,
    WR_CB: 0.10,
    GAME_STATE: 0.05,
    // Game Control (0.25 total)
    CLOCK: 0.15,
    WEATHER: 0.10
};
/**
 * Build reason strings for spread edge
 */ function buildSpreadEdgeReasons(params) {
    const { factors, factorBreakdown, score } = params;
    const reasons = [];
    // Only include factors with meaningful weighted contribution (≥ 0.07)
    const threshold = 0.07;
    // Trenches
    if (Math.abs(factorBreakdown.trenches) >= threshold) {
        if (factorBreakdown.trenches > 0) {
            reasons.push("Favorite has superior trench control on both sides of the ball");
        } else {
            reasons.push("Dog has advantage in trenches, limiting favorite's ability to control tempo");
        }
    }
    // Red Zone
    if (Math.abs(factorBreakdown.redZone) >= threshold) {
        if (factorBreakdown.redZone > 0) {
            reasons.push("Favorite offense finishes drives reliably in the red zone");
        } else {
            reasons.push("Favorite struggles to convert red zone opportunities into touchdowns");
        }
    }
    // Clock Control
    if (Math.abs(factorBreakdown.clock) >= threshold) {
        if (factorBreakdown.clock > 0) {
            reasons.push("Clock-control dynamics favor the favorite maintaining and extending leads");
        } else {
            reasons.push("Dog's pace advantage could limit favorite's possessions and scoring margin");
        }
    }
    // WR/CB
    if (Math.abs(factorBreakdown.wrCb) >= threshold) {
        if (factorBreakdown.wrCb > 0) {
            reasons.push("WR/CB matchups create reliable separation for the favorite");
        } else {
            reasons.push("Dog's coverage neutralizes favorite's receiving threats");
        }
    }
    // Scheme
    if (Math.abs(factorBreakdown.scheme) >= threshold) {
        if (factorBreakdown.scheme > 0) {
            reasons.push("Favorite's scheme demonstrates higher stability under pressure");
        } else {
            reasons.push("Dog's defensive scheme creates structural problems for favorite's offense");
        }
    }
    // Pass Protection
    if (Math.abs(factorBreakdown.passProtection) >= threshold) {
        if (factorBreakdown.passProtection > 0) {
            reasons.push("Favorite's pass protection provides consistent pocket stability");
        } else {
            reasons.push("Dog's pass rush threatens to disrupt favorite's passing game");
        }
    }
    // Weather
    if (Math.abs(factorBreakdown.weather) >= threshold) {
        if (factorBreakdown.weather > 0) {
            reasons.push("Weather conditions support favorite's game plan execution");
        } else {
            reasons.push("Weather instability may limit favorite's offensive consistency");
        }
    }
    // Game State
    if (Math.abs(factorBreakdown.gameState) >= threshold) {
        if (factorBreakdown.gameState > 0) {
            reasons.push("Expected game script aligns with favorite's strengths");
        } else {
            reasons.push("Game script likely forces favorite into unfavorable situations");
        }
    }
    // If we have very few reasons, add a summary
    if (reasons.length === 0) {
        if (Math.abs(score) < 0.10) {
            reasons.push("Spread edge is neutral with balanced advantages on both sides");
        } else if (score > 0) {
            reasons.push("Favorite holds moderate overall edge across multiple factors");
        } else {
            reasons.push("Dog has moderate overall edge across multiple factors");
        }
    }
    // Return 2-5 reasons (prioritize structural factors)
    return reasons.slice(0, 5);
}
function computeSpreadEdge(factors) {
    // Compute weighted contributions
    const contributions = {
        trenches: SPREAD_WEIGHTS.TRENCHES * factors.trenchesEdgeForFavorite,
        passProtection: SPREAD_WEIGHTS.PASS_PROTECTION * factors.passProtectionEdgeForFavorite,
        scheme: SPREAD_WEIGHTS.SCHEME * factors.schemeStabilityForFavorite,
        discipline: SPREAD_WEIGHTS.DISCIPLINE * factors.disciplineForFavorite,
        redZone: SPREAD_WEIGHTS.RED_ZONE * factors.redZoneEdgeForFavorite,
        rb: SPREAD_WEIGHTS.RB * factors.rbConsistencyForFavorite,
        wrCb: SPREAD_WEIGHTS.WR_CB * factors.wrCbMismatchForFavorite,
        gameState: SPREAD_WEIGHTS.GAME_STATE * factors.gameStateFitForFavorite,
        clock: SPREAD_WEIGHTS.CLOCK * factors.clockControlAdvantageForFavorite,
        weather: SPREAD_WEIGHTS.WEATHER * factors.weatherStabilityForFavorite
    };
    // Sum all contributions
    const spreadRaw = contributions.trenches + contributions.passProtection + contributions.scheme + contributions.discipline + contributions.redZone + contributions.rb + contributions.wrCb + contributions.gameState + contributions.clock + contributions.weather;
    // Clamp to [-1, 1]
    const score = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$utils$2f$edge$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clampEdge"])(spreadRaw);
    // Build reasons
    const reasons = buildSpreadEdgeReasons({
        factors,
        factorBreakdown: contributions,
        score
    });
    return {
        score,
        reasons,
        factorBreakdown: contributions
    };
}
}),
"[project]/apps/engine/src/pipeline/runMetricsForGame.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "runMetricsForGame",
    ()=>runMetricsForGame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/wrCbMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$trenchesAdvantage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/trenchesAdvantage.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$schemeMatchup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/schemeMatchup.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$paceIndex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/paceIndex.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$upsetRisk$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/upsetRisk.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$volatilityMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/volatilityMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$explosivesMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/explosivesMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$gameStateMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/gameStateMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$weatherMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/weatherMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$teMatchup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/teMatchup.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$rbOutlook$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/rbOutlook.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$refsMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/refsMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$momentumMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/momentumMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$passRushMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/passRushMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$factorCommentary$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/factorCommentary.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbArchetypeMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/wrCbArchetypeMatchups.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$passRushDeceptionProtectionMismatch$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/passRushDeceptionProtectionMismatch.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$schemeStressors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/schemeStressors.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$redZoneFinishing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/redZoneFinishing.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$clockControlPaceDistortion$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/clockControlPaceDistortion.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbArchetypeMismatch$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/wrCbArchetypeMismatch.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$redZoneEdge$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/redZoneEdge.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$specialTeamsVolatility$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/specialTeamsVolatility.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$spreadEdge$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/metrics/spreadEdge.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function runMetricsForGame(game, favoriteTeamId) {
    const trenches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$trenchesAdvantage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeTrenches"])(game);
    const te = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$teMatchup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeTeMatchups"])(game);
    const scheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$schemeMatchup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeSchemeMatchups"])(game);
    const refs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$refsMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeRefMatchups"])(game);
    const paceEdge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$paceIndex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computePaceEdge"])(game);
    // Compute volatility matchups
    const volatility = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$volatilityMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeVolatilityMatchups"])(game);
    // Compute explosive matchups
    const explosives = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$explosivesMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeExplosiveMatchups"])(game);
    // Compute RB outlooks
    const rb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$rbOutlook$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeRbOutlooks"])(game, trenches, favoriteTeamId);
    const weatherImpact = game.conditions.precipitation ? -0.2 : 0;
    const refImpact = game.refs.crew.homeBias;
    const schemeEdgeHome = scheme.home.advantage;
    const homeId = game.homeTeam.teamId;
    const awayId = game.awayTeam.teamId;
    const underdogTeamId = favoriteTeamId === homeId ? awayId : homeId;
    const favoriteIsHome = favoriteTeamId === homeId;
    const isDogHome = underdogTeamId === homeId;
    // Compute WR/CB matchups (needs favoriteIsHome)
    const wrCbMatchups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeWrCbMatchups"])(game.homeTeam, game.awayTeam, favoriteIsHome);
    // ============================================================================
    // WR/CB Archetype Mismatch: Specific archetype-based matchup analysis
    // ============================================================================
    // TODO: Replace with real scouting data when available
    // Stub WR/CB rooms with neutral mix of archetypes
    const neutralWrRoom = [
        "speedster",
        "technician",
        "bully"
    ];
    const neutralCbRoom = [
        "press-man",
        "off-man",
        "match-zone"
    ];
    const favoriteWrRoom = favoriteIsHome ? neutralWrRoom : neutralWrRoom; // TODO: real data
    const favoriteCbRoom = favoriteIsHome ? neutralCbRoom : neutralCbRoom; // TODO
    const dogWrRoom = favoriteIsHome ? neutralWrRoom : neutralWrRoom; // TODO
    const dogCbRoom = favoriteIsHome ? neutralCbRoom : neutralCbRoom; // TODO
    const wrCbArchetypeMismatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbArchetypeMismatch$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeWrCbArchetypeMismatch"])({
        favoriteWrRoom,
        favoriteCbRoom,
        dogWrRoom,
        dogCbRoom
    });
    // ============================================================================
    // Red Zone Edge: Simplified RZ Finishing vs RZ Resistance
    // ============================================================================
    // TODO: Replace with real scouting data when available
    // Stub red zone profiles with neutral values
    const neutralRzOffense = {
        runPush: 0.5,
        condensedWrValue: 0.5,
        teUtility: 0.5,
        discipline: 0.75
    };
    const neutralRzDefense = {
        gapIntegrity: 0.5,
        rzPassContest: 0.5,
        compressionSkill: 0.5,
        stopRate: 0.5
    };
    const favoriteRzOffense = favoriteIsHome ? neutralRzOffense : neutralRzOffense; // TODO: real data
    const favoriteRzDefense = favoriteIsHome ? neutralRzDefense : neutralRzDefense; // TODO
    const dogRzOffense = favoriteIsHome ? neutralRzOffense : neutralRzOffense; // TODO
    const dogRzDefense = favoriteIsHome ? neutralRzDefense : neutralRzDefense; // TODO
    const redZoneEdge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$redZoneEdge$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeRedZoneEdgeForGame"])({
        favoriteOffense: favoriteRzOffense,
        favoriteDefense: favoriteRzDefense,
        dogOffense: dogRzOffense,
        dogDefense: dogRzDefense
    });
    // ============================================================================
    // Special Teams Volatility: Chaos potential that widens outcome distribution
    // ============================================================================
    // TODO: Replace with real scouting data when available
    // Stub special teams profiles with neutral values
    const neutralSpecialTeams = {
        returnThreat: 0.5,
        returnLiability: 0.5,
        kickerStability: 0.75,
        punterStability: 0.75,
        blockAndMuffRisk: 0.25,
        coverageDiscipline: 0.6
    };
    const favoriteSpecialTeams = favoriteIsHome ? neutralSpecialTeams : neutralSpecialTeams; // TODO: real data
    const dogSpecialTeams = favoriteIsHome ? neutralSpecialTeams : neutralSpecialTeams; // TODO
    const specialTeamsVolatility = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$specialTeamsVolatility$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeSpecialTeamsVolatility"])({
        favorite: favoriteSpecialTeams,
        dog: dogSpecialTeams
    });
    // Compute game state matchups (needs favoriteIsHome)
    const trenchScores = {
        homeTrenchScore: (trenches.home.olRun.advantage + trenches.home.olPass.advantage) / 2,
        awayTrenchScore: (trenches.away.olRun.advantage + trenches.away.olPass.advantage) / 2
    };
    const gameState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$gameStateMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeGameStateMatchups"])(game, trenchScores, explosives, volatility, favoriteIsHome);
    // Compute weather matchups (needs trench scores)
    const weatherMatchups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$weatherMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeWeatherMatchups"])(game, trenchScores);
    // Compute momentum matchups (needs context and favoriteIsHome)
    const homeScript = game.homeTeam.offense.script;
    const awayScript = game.awayTeam.offense.script;
    const momentumMatchups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$momentumMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeMomentumMatchups"])(game.homeTeam, game.awayTeam, homeScript, awayScript, game.context, favoriteIsHome);
    const trenchesEdgeForDog = isDogHome ? trenches.home.olRun.advantage + trenches.home.olPass.advantage - (trenches.away.olRun.advantage + trenches.away.olPass.advantage) : trenches.away.olRun.advantage + trenches.away.olPass.advantage - (trenches.home.olRun.advantage + trenches.home.olPass.advantage);
    // Explosive edge for dog: positive = dog has more explosive upside
    // (includes WR mismatch contribution)
    const explosiveEdgeForDog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$explosivesMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeExplosiveEdgeForDog"])(explosives, isDogHome, wrCbMatchups.wrMismatchEdgeForDog);
    // Scheme edge for dog: positive = dog has scheme advantage
    const dogSchemeAdvantage = isDogHome ? scheme.home.advantage : scheme.away.advantage;
    const favoriteSchemeAdvantage = isDogHome ? scheme.away.advantage : scheme.home.advantage;
    const schemeEdgeForDog = dogSchemeAdvantage - favoriteSchemeAdvantage;
    // Volatility edge for dog: positive = dog has more chaos/variance
    const volatilityEdgeForDog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$volatilityMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeVolatilityEdgeForDog"])(volatility, isDogHome);
    // Compute RB edge for dog
    const favoriteRb = favoriteIsHome ? rb.home : rb.away;
    const dogRb = favoriteIsHome ? rb.away : rb.home;
    // RB path score: high environment, low suppression = strong path
    const favoriteRbPathScore = favoriteRb.environmentScore - favoriteRb.suppressionRisk;
    const dogRbPathScore = dogRb.environmentScore - dogRb.suppressionRisk;
    // Edge for dog: positive = dog has better RB path
    let rbEdgeForDog = dogRbPathScore - favoriteRbPathScore;
    rbEdgeForDog = Math.max(-1, Math.min(1, rbEdgeForDog)); // clamp to [-1, 1]
    // WR/CB edge for dog is computed in wrCbMatchups.wrMismatchEdgeForDog
    // Ref edge for dog: positive = refs favor dog
    const dogRefsScore = isDogHome ? refs.homeRefsScore : refs.awayRefsScore;
    const favoriteRefsScore = isDogHome ? refs.awayRefsScore : refs.homeRefsScore;
    const refEdgeForDog = dogRefsScore - favoriteRefsScore;
    // Game state edge for dog: positive = script favors dog
    const gameStateEdgeForDog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$gameStateMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeGameStateEdgeForDog"])(gameState, isDogHome);
    // Weather edge for dog: positive = weather helps dog
    const weatherEdgeForDog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$weatherMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeWeatherEdgeForDog"])(weatherMatchups, isDogHome);
    // Momentum edge for dog: positive = dog has momentum/pressure advantage
    const momentumEdgeForDog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$momentumMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeMomentumEdgeForDog"])(momentumMatchups, favoriteIsHome);
    // Compute pass rush matchups (needs favoriteIsHome)
    const passRushMatchups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$passRushMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computePassRushMatchups"])(game.homeTeam, game.awayTeam, favoriteIsHome);
    // Compute WR/CB archetype matchups
    // TODO: Replace stub data with actual scouting layer when available
    const homeWrCbArchetypeInput = {
        receivers: [],
        corners: [],
        coverage: {
            manRate: 0.5,
            zoneRate: 0.5,
            pressRate: 0.3
        },
        passProtectionReliability: (game.homeTeam.passProtection.tacklePassBlock + game.homeTeam.passProtection.interiorPassBlock) / 2
    };
    const awayWrCbArchetypeInput = {
        receivers: [],
        corners: [],
        coverage: {
            manRate: 0.5,
            zoneRate: 0.5,
            pressRate: 0.3
        },
        passProtectionReliability: (game.awayTeam.passProtection.tacklePassBlock + game.awayTeam.passProtection.interiorPassBlock) / 2
    };
    const wrCbArchetypeMatchups = {
        home: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbArchetypeMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeWrCbArchetypeEdgeForSide"])(homeWrCbArchetypeInput),
        away: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$wrCbArchetypeMatchups$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeWrCbArchetypeEdgeForSide"])(awayWrCbArchetypeInput)
    };
    // Compute pass rush deception vs protection mismatch
    // TODO: Replace stub data with actual scouting layer when available
    const homeDefenseDeception = {
        deceptionComplexity: 0.5,
        stuntTwistRate: 0.5,
        simulatedPressureRate: 0.5,
        mugLookRate: 0.5,
        disguiseFrequency: 0.5,
        frontMultiplicity: 0.5,
        blitzRate: 0.5,
        deceptionExecutionQuality: 0.5
    };
    const awayDefenseDeception = {
        deceptionComplexity: 0.5,
        stuntTwistRate: 0.5,
        simulatedPressureRate: 0.5,
        mugLookRate: 0.5,
        disguiseFrequency: 0.5,
        frontMultiplicity: 0.5,
        blitzRate: 0.5,
        deceptionExecutionQuality: 0.5
    };
    const homeOffenseProtection = {
        basePassProtectionGrade: (game.homeTeam.passProtection.tacklePassBlock + game.homeTeam.passProtection.interiorPassBlock) / 2,
        stuntPickupGrade: 0.5,
        simulatedPressureHandling: 0.5,
        blitzPickupGrade: 0.5,
        mugLookHandling: 0.5,
        frontMultiplicityComfort: 0.5,
        communicationGrade: 0.5,
        protectionRuleFlexibility: 0.5
    };
    const awayOffenseProtection = {
        basePassProtectionGrade: (game.awayTeam.passProtection.tacklePassBlock + game.awayTeam.passProtection.interiorPassBlock) / 2,
        stuntPickupGrade: 0.5,
        simulatedPressureHandling: 0.5,
        blitzPickupGrade: 0.5,
        mugLookHandling: 0.5,
        frontMultiplicityComfort: 0.5,
        communicationGrade: 0.5,
        protectionRuleFlexibility: 0.5
    };
    const homeContext = {
        qbVsPressureExperience: 0.5,
        qbHotRouteMastery: 0.5,
        ocPressurePlanQuality: 0.5,
        tempoOffense: 0.5,
        crowdNoiseAgainstOffense: 0.3
    };
    const awayContext = {
        qbVsPressureExperience: 0.5,
        qbHotRouteMastery: 0.5,
        ocPressurePlanQuality: 0.5,
        tempoOffense: 0.5,
        crowdNoiseAgainstOffense: 0.7
    };
    const passRushDeceptionProtectionMismatch = {
        home: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$passRushDeceptionProtectionMismatch$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computePassRushDeceptionProtectionEdgeForSide"])({
            defenseDeception: awayDefenseDeception,
            offenseProtection: homeOffenseProtection,
            context: homeContext
        }),
        away: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$passRushDeceptionProtectionMismatch$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computePassRushDeceptionProtectionEdgeForSide"])({
            defenseDeception: homeDefenseDeception,
            offenseProtection: awayOffenseProtection,
            context: awayContext
        })
    };
    // ============================================================================
    // Scheme Stressors: Offensive Scheme vs Defensive Vulnerability
    // ============================================================================
    // TODO: Replace with real scouting data when available
    const homeOffensiveScheme = {
        baseRunConcept: "zone",
        basePassConcept: "spreadQuick",
        tempoFrequency: 0.5,
        huddleVsNoHuddleRatio: 0.5,
        rpoUsage: 0.5,
        playActionRate: 0.5,
        motionUsage: 0.5,
        formationVariety: 0.5,
        formationWidth: 0.5,
        schemeCreativity: 0.5,
        executionDiscipline: 0.5,
        heavyPersonnelRate: 0.5,
        lightPersonnelRate: 0.5
    };
    const awayOffensiveScheme = {
        baseRunConcept: "zone",
        basePassConcept: "spreadQuick",
        tempoFrequency: 0.5,
        huddleVsNoHuddleRatio: 0.5,
        rpoUsage: 0.5,
        playActionRate: 0.5,
        motionUsage: 0.5,
        formationVariety: 0.5,
        formationWidth: 0.5,
        schemeCreativity: 0.5,
        executionDiscipline: 0.5,
        heavyPersonnelRate: 0.5,
        lightPersonnelRate: 0.5
    };
    const homeDefensiveVulnerability = {
        vsTempoVulnerability: 0.5,
        vsRpoVulnerability: 0.5,
        vsPlayActionVulnerability: 0.5,
        vsMotionVulnerability: 0.5,
        vsFormationVarietyVulnerability: 0.5,
        vsWideFormationsVulnerability: 0.5,
        vsHeavyPersonnelVulnerability: 0.5,
        vsLightPersonnelVulnerability: 0.5,
        vsCreativeSchemeVulnerability: 0.5,
        structuralAdaptability: 0.5,
        gameplanQuality: 0.5,
        communicationGrade: 0.5,
        disciplineGrade: 0.5
    };
    const awayDefensiveVulnerability = {
        vsTempoVulnerability: 0.5,
        vsRpoVulnerability: 0.5,
        vsPlayActionVulnerability: 0.5,
        vsMotionVulnerability: 0.5,
        vsFormationVarietyVulnerability: 0.5,
        vsWideFormationsVulnerability: 0.5,
        vsHeavyPersonnelVulnerability: 0.5,
        vsLightPersonnelVulnerability: 0.5,
        vsCreativeSchemeVulnerability: 0.5,
        structuralAdaptability: 0.5,
        gameplanQuality: 0.5,
        communicationGrade: 0.5,
        disciplineGrade: 0.5
    };
    const schemeStressors = {
        home: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$schemeStressors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeSchemeStressorsEdgeForSide"])({
            offensiveScheme: homeOffensiveScheme,
            defensiveVulnerability: awayDefensiveVulnerability
        }),
        away: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$schemeStressors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeSchemeStressorsEdgeForSide"])({
            offensiveScheme: awayOffensiveScheme,
            defensiveVulnerability: homeDefensiveVulnerability
        })
    };
    // ============================================================================
    // Red Zone Finishing: Offensive RZ Ability vs Defensive RZ Resistance
    // ============================================================================
    // TODO: Replace with real scouting data when available
    const neutralOffenseRz = {
        redZoneTripsPerGame: 0.5,
        redZoneTdRate: 0.5,
        redZoneScoringRate: 0.8,
        powerRunSuccessRate: 0.5,
        redZoneRunRate: 0.5,
        qbDesignedRunThreatRz: 0.5,
        qbScrambleThreatRz: 0.5,
        redZonePassRate: 0.5,
        playActionRzRate: 0.5,
        contestedCatchThreatRz: 0.5,
        tightWindowAccuracyRz: 0.5,
        redZoneTurnoverRate: 0.15,
        redZonePenaltyRate: 0.15,
        redZonePlayCallingAggressiveness: 0.5
    };
    const neutralDefenseRz = {
        redZoneTdRateAllowed: 0.5,
        redZoneScoringRateAllowed: 0.8,
        redZoneRunStuffRate: 0.5,
        shortYardageSuccessAllowed: 0.5,
        coverageTightnessRz: 0.5,
        redZonePressureRate: 0.5,
        redZoneBlitzRate: 0.5,
        disruptivePlayRateRz: 0.5,
        redZoneExplosivesAllowedRate: 0.1,
        redZonePenaltyRateDefense: 0.15,
        assignmentBustRateRz: 0.15,
        goalLineFrontQuality: 0.5
    };
    const homeOffenseRz = neutralOffenseRz; // TODO: real data
    const awayOffenseRz = neutralOffenseRz; // TODO
    const homeDefenseRz = neutralDefenseRz; // TODO
    const awayDefenseRz = neutralDefenseRz; // TODO
    const homeRzContext = {
        kickerReliability: 0.6,
        fourthDownAggressiveness: 0.5,
        crowdNoiseAgainstOffense: 0.3,
        weatherKickingImpact: 0.2
    };
    const awayRzContext = {
        kickerReliability: 0.6,
        fourthDownAggressiveness: 0.5,
        crowdNoiseAgainstOffense: 0.7,
        weatherKickingImpact: 0.2
    };
    const redZoneFinishing = {
        home: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$redZoneFinishing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeRedZoneFinishingEdgeForSide"])({
            offenseRz: homeOffenseRz,
            defenseRz: awayDefenseRz,
            context: homeRzContext
        }),
        away: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$redZoneFinishing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeRedZoneFinishingEdgeForSide"])({
            offenseRz: awayOffenseRz,
            defenseRz: homeDefenseRz,
            context: awayRzContext
        })
    };
    // ============================================================================
    // Clock Control & Pace Distortion: Tempo Control and Game Flow
    // ============================================================================
    // TODO: Replace with real scouting data when available
    const neutralOffensivePace = {
        baselineTempo: 0.5,
        tempoFlexibility: 0.5,
        runRateNeutral: 0.5,
        earlyDownSuccessRate: 0.5,
        runRateWhenLeading: 0.5,
        fourMinuteOffenseEffectiveness: 0.5,
        explosiveRateWhenLeading: 0.5,
        passRateWhenTrailing: 0.5,
        twoMinuteOffenseEffectiveness: 0.5,
        comebackExplosivePassRate: 0.5,
        thirdDownConversionRate: 0.5,
        averageDriveLengthPlays: 0.5,
        penaltyRatePaceSituations: 0.15
    };
    const neutralDefensivePace = {
        conditioningIndex: 0.5,
        depthQualityFrontSeven: 0.5,
        depthQualitySecondary: 0.5,
        substitutionReliability: 0.5,
        longDriveSuccessRateAllowed: 0.5,
        fourMinuteDefenseQuality: 0.5,
        vsTempoVulnerability: 0.5,
        bustRateVsTempo: 0.5,
        explosiveAllowedVsTempo: 0.5,
        preventDefenseQuality: 0.5,
        twoMinuteDefenseQuality: 0.5
    };
    const homeOffensivePace = neutralOffensivePace; // TODO: real data
    const awayOffensivePace = neutralOffensivePace; // TODO
    const homeDefensivePace = neutralDefensivePace; // TODO
    const awayDefensivePace = neutralDefensivePace; // TODO
    // Determine spread magnitude (normalized 0-1)
    const spreadMagnitude = Math.min(Math.abs(game.context.spread) / 14, 1); // 14 pt spread = 1.0
    // Determine total points expectation (normalized 0-1)
    const totalPointsExpectation = Math.min(game.context.totalPoints / 60, 1); // 60 pts = 1.0
    const homePaceContext = {
        spreadFavorite: favoriteTeamId === homeId,
        spreadMagnitude,
        totalPointsExpectation,
        homeOffense: true,
        crowdNoiseAgainstOffense: 0.3
    };
    const awayPaceContext = {
        spreadFavorite: favoriteTeamId === awayId,
        spreadMagnitude,
        totalPointsExpectation,
        homeOffense: false,
        crowdNoiseAgainstOffense: 0.7
    };
    const clockControlPace = {
        home: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$clockControlPaceDistortion$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeClockControlPaceEdgeForSide"])({
            offensePace: homeOffensivePace,
            defensePace: awayDefensivePace,
            context: homePaceContext
        }),
        away: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$clockControlPaceDistortion$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeClockControlPaceEdgeForSide"])({
            offensePace: awayOffensivePace,
            defensePace: homeDefensivePace,
            context: awayPaceContext
        })
    };
    const upsetFactors = {
        trenchesEdgeForDog,
        explosiveEdgeForDog,
        schemeEdgeForDog,
        volatilityEdgeForDog,
        refTiltForDog: refEdgeForDog,
        weatherEdgeForDog,
        rbEdgeForDog,
        wrCbEdgeForDog: wrCbMatchups.wrMismatchEdgeForDog,
        wrCbArchetypeEdgeForDog: wrCbArchetypeMismatch.advantageForDog,
        redZoneEdgeForDog: redZoneEdge.advantageForDog,
        specialTeamsVolatilityForDog: specialTeamsVolatility.volatilityForDog,
        gameStateEdgeForDog,
        momentumEdgeForDog,
        passRushEdgeForDog: passRushMatchups.passRushEdgeForDog
    };
    const upset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$upsetRisk$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeUpsetRisk"])(favoriteTeamId, underdogTeamId, upsetFactors);
    // Compute spread edge (favorite-oriented, stability-focused)
    // Transform dog-relative factors to favorite-relative
    const spreadEdgeFactors = {
        // Macro Stability
        trenchesEdgeForFavorite: -trenchesEdgeForDog,
        passProtectionEdgeForFavorite: -passRushMatchups.passRushEdgeForDog,
        schemeStabilityForFavorite: -schemeEdgeForDog,
        disciplineForFavorite: -refEdgeForDog,
        // Drive Reliability
        redZoneEdgeForFavorite: -redZoneEdge.advantageForDog,
        rbConsistencyForFavorite: -rbEdgeForDog,
        wrCbMismatchForFavorite: -wrCbArchetypeMismatch.advantageForDog,
        gameStateFitForFavorite: -gameStateEdgeForDog,
        // Game Control
        clockControlAdvantageForFavorite: favoriteIsHome ? clockControlPace.home.edgeScore - clockControlPace.away.edgeScore : clockControlPace.away.edgeScore - clockControlPace.home.edgeScore,
        weatherStabilityForFavorite: -weatherEdgeForDog
    };
    const spreadEdge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$spreadEdge$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["computeSpreadEdge"])(spreadEdgeFactors);
    const commentary = {
        factors: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$metrics$2f$factorCommentary$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildFactorCommentary"])(upsetFactors)
    };
    return {
        gameId: game.gameId,
        wrCbMatchups,
        wrCbArchetypeMismatch,
        redZoneEdge,
        specialTeamsVolatility,
        wrCbArchetypeMatchups,
        passRushDeceptionProtectionMismatch,
        schemeStressors,
        redZoneFinishing,
        clockControlPace,
        trenches,
        te,
        rb,
        scheme,
        refs,
        explosives,
        volatility,
        gameState,
        weatherMatchups,
        momentumMatchups,
        passRushMatchups,
        macro: {
            paceEdge,
            weatherImpact,
            refImpact,
            schemeEdgeHome
        },
        upset,
        spreadEdge,
        commentary
    };
}
}),
"[project]/apps/web/app/api/pythia/football/game/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$7_react$2d$dom$40$19$2e$2$2e$1_react$40$19$2e$2$2e$1_$5f$react$40$19$2e$2$2e$1$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.7_react-dom@19.2.1_react@19.2.1__react@19.2.1/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$schedule$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/pythia/football/schedule.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$teamProfiles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/pythia/football/teamProfiles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$buildGameInput$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/pythia/football/buildGameInput.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$pipeline$2f$runMetricsForGame$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/engine/src/pipeline/runMetricsForGame.ts [app-route] (ecmascript)");
;
;
;
;
;
async function GET(_req, { params }) {
    try {
        const { id } = await params;
        const game = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$schedule$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGameById"])(id);
        if (!game) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$7_react$2d$dom$40$19$2e$2$2e$1_react$40$19$2e$2$2e$1_$5f$react$40$19$2e$2$2e$1$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Game not found"
            }, {
                status: 404
            });
        }
        const home = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$teamProfiles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTeamProfile"])(game.homeTeamId);
        const away = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$teamProfiles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTeamProfile"])(game.awayTeamId);
        const { input, favoriteTeamId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$pythia$2f$football$2f$buildGameInput$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPythiaGameInput"])(game, home, away);
        const sheet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$engine$2f$src$2f$pipeline$2f$runMetricsForGame$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runMetricsForGame"])(input, favoriteTeamId);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$7_react$2d$dom$40$19$2e$2$2e$1_react$40$19$2e$2$2e$1_$5f$react$40$19$2e$2$2e$1$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            id: game.id,
            date: game.date,
            kickoff: game.kickoff,
            league: game.league,
            spread: game.spread,
            total: game.total,
            homeTeam: {
                id: home.id,
                name: home.name
            },
            awayTeam: {
                id: away.id,
                name: away.name
            },
            spreadEdge: {
                score: sheet.spreadEdge.score,
                reasons: sheet.spreadEdge.reasons,
                factorBreakdown: sheet.spreadEdge.factorBreakdown
            },
            upsetRisk: {
                score: sheet.upset.riskScore,
                favoriteTeamId: sheet.upset.favoriteTeamId,
                underdogTeamId: sheet.upset.underdogTeamId,
                factors: sheet.upset.factors
            },
            // Include key mid-level metrics for deeper analysis
            trenches: {
                home: sheet.trenches.home,
                away: sheet.trenches.away
            },
            wrCbMatchups: sheet.wrCbMatchups,
            redZoneEdge: sheet.redZoneEdge,
            specialTeamsVolatility: sheet.specialTeamsVolatility,
            explosives: sheet.explosives,
            volatility: sheet.volatility,
            weatherMatchups: sheet.weatherMatchups,
            passRushMatchups: sheet.passRushMatchups
        });
    } catch (error) {
        console.error("Error in /api/pythia/football/game/[id]:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$7_react$2d$dom$40$19$2e$2$2e$1_react$40$19$2e$2$2e$1_$5f$react$40$19$2e$2$2e$1$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Internal server error",
            details: error instanceof Error ? error.message : String(error)
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__432ef787._.js.map