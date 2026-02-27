import React from 'react';
import { Shield, Vote, Sprout, MessageSquare, Wallet } from 'lucide-react';

const KampungDashboard = () => {
  return (
    <div className="p-8 bg-slate-900 text-white min-h-screen font-sans">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-green-400">Kampung Web3 Hub</h1>
        <p className="text-slate-400 mt-2">Empowering Rural Economies through Zero-Knowledge Infrastructure</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Pilar 1: Private Economy */}
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-green-500 transition-all">
          <Wallet className="mb-4 text-green-400" size={32} />
          <h3 className="text-xl font-semibold">Private Token Economy</h3>
          <p className="text-sm text-slate-400 mt-2">Circulating KampungToken via Aztec L2. Ensuring financial privacy for every villager.</p>
          <div className="mt-4 text-xs font-mono text-green-500 bg-black p-2 rounded">Status: Mainnet Ready</div>
        </div>

        {/* Pilar 2: ZK Voting */}
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 transition-all">
          <Vote className="mb-4 text-blue-400" size={32} />
          <h3 className="text-xl font-semibold">Governance (DAO)</h3>
          <p className="text-sm text-slate-400 mt-2">Private ballot for village decisions. Anti-coercion & double-voting protection.</p>
          <div className="mt-4 text-xs font-mono text-blue-500 bg-black p-2 rounded">Status: 124 Votes Cast</div>
        </div>

        {/* Pilar 3: RWA Subsidy */}
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-yellow-500 transition-all">
          <Sprout className="mb-4 text-yellow-400" size={32} />
          <h3 className="text-xl font-semibold">Agricultural Grants</h3>
          <p className="text-sm text-slate-400 mt-2">Verified land-area proofs for fertilizer distribution. No data leaks.</p>
          <div className="mt-4 text-xs font-mono text-yellow-500 bg-black p-2 rounded">Status: 45 Ha Verified</div>
        </div>
      </div>

      <footer className="mt-20 border-t border-slate-800 pt-8 text-center text-slate-500 text-xs">
        Built natively on a Chromebook Linux environment | Powered by Aztec Network
      </footer>
    </div>
  );
};

export default KampungDashboard;
