import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 pt-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Football Pythia
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Advanced football game analysis powered by the Pythia metrics engine.
            Evaluate spread edges, upset risk, and matchup-specific factors with precision.
          </p>
        </div>

        <div className="bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-700 mb-12">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-blue-400 mb-2">Spread Edge</div>
              <p className="text-sm text-gray-400">
                Quantify which side of the spread has the structural advantage
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-yellow-400 mb-2">Upset Risk</div>
              <p className="text-sm text-gray-400">
                Measure underdog's realistic chance to win outright
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-purple-400 mb-2">Deep Metrics</div>
              <p className="text-sm text-gray-400">
                Trenches, WR/CB, red zone, special teams, and more
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/pythia/football"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Open Football Pythia →
            </Link>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold mb-3 text-gray-300">Developer Access</h2>
          <p className="text-sm text-gray-400 mb-3">API endpoints available:</p>
          <ul className="space-y-2 text-sm font-mono">
            <li className="text-gray-500">
              <span className="text-green-400">GET</span> /api/pythia/football/games?date=YYYY-MM-DD
            </li>
            <li className="text-gray-500">
              <span className="text-green-400">GET</span> /api/pythia/football/game/[id]
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
