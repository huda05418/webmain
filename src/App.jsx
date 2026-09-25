import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import {
  Bot,
  ShoppingBag,
  Zap,
  Check,
  ArrowRight,
  LogIn,
  Trophy,
  Sparkles,
  Shield,
  Activity,
  ExternalLink
} from 'lucide-react';

const TopTicker = ({ items }) => {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="bg-black border-b border-blue-950/80 py-2 overflow-hidden select-none pointer-events-none relative z-20">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 px-3 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600/90 border border-blue-400/30 text-[11px] font-semibold text-white shadow-lg shadow-blue-600/30">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse"></span>
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    fetchLeaderboard();

    return () => subscription.unsubscribe();
  }, []);

  const fetchLeaderboard = async () => {
    const { data } = await supabase
      .from('leaderboard')
      .select('user_id, name, avatar_url, total_spend')
      .order('total_spend', { ascending: false })
      .limit(8);
    if (data) setLeaderboard(data);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    const dashboardUrl = import.meta.env.VITE_DASHBOARD_URL || 'http://panel.nexushaven.site';
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${dashboardUrl}/auth/callback`
      }
    });
    setLoading(false);
  };

  const autoPostUrl = import.meta.env.VITE_DASHBOARD_URL || 'http://panel.nexushaven.site';
  const autoOrderUrl = '#auto-order-coming-soon';

  const tickerItems = [
    'Agus Baru saja Membeli {Product}',
    'Budi Baru saja Membeli {Auto-Post VIP}',
    'Rian Baru saja Membeli {Auto-Order Starter}',
    'Dina Baru saja Membeli {Auto-Post Pro}',
    'Eko Baru saja Membeli {Auto-Order Pro}'
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      <TopTicker items={tickerItems} />

      <section className="relative min-h-[480px] sm:min-h-[540px] md:min-h-[580px] bg-black text-white flex flex-col justify-between overflow-hidden">
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover pointer-events-none scale-105 translate-x-5 sm:translate-x-14 md:translate-x-20"
            style={{ objectPosition: '80% center' }}
          >
            <source src="/background.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 via-40% sm:via-35% to-transparent pointer-events-none z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none z-10"></div>

        <header className="relative z-20 px-4 sm:px-8 lg:px-12 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Nexus Logo"
                className="w-10 h-10 object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]"
              />
              <div className="font-bold text-lg sm:text-xl text-white tracking-tight">
                Nexus Haven
              </div>
            </div>

            <div>
              {user ? (
                <a
                  href={autoPostUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 font-semibold text-xs sm:text-sm text-white transition-all shadow-lg shadow-blue-600/40 backdrop-blur-sm"
                >
                  <span>Buka Panel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 font-semibold text-xs sm:text-sm text-white transition-all shadow-lg shadow-blue-600/40 backdrop-blur-sm disabled:opacity-50"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Google</span>
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="relative z-20 px-4 sm:px-8 lg:px-12 py-10 sm:py-16 max-w-7xl mx-auto w-full my-auto">
          <div className="max-w-xl text-left">
            <h1 className="font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.05]">
              <span className="text-blue-500 block drop-shadow-sm">Digital</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 block drop-shadow-sm">
                Solutions Hub
              </span>
            </h1>
            
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-lg drop-shadow">
              Strategi Peningkatan Penjualan dan Pemasaran.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={autoPostUrl}
                className="px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/50 flex items-center gap-2"
              >
                <span>Mulai Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-20 px-4 sm:px-8 lg:px-12 pb-6 max-w-7xl mx-auto w-full">
          <p className="text-xs sm:text-sm text-blue-200/80 max-w-2xl text-left drop-shadow">
            <strong className="text-white font-semibold">Nexus Store</strong> adalah pusat gerbang penyedia otomatisasi digital &amp; strategi pemasaran untuk efisiensi transaksi instan 24/7.
          </p>
        </div>

      </section>

      <main className="flex-1 bg-slate-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pilih Layanan
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1.5">
              Klik tombol di bawah untuk langsung menuju layanan yang Anda butuhkan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
            
            <div className="rounded-[32px] bg-white border-2 border-slate-900 p-8 sm:p-9 flex flex-col justify-between shadow-[0_16px_36px_rgba(0,0,0,0.12)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.18)] transition-all transform hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Aktif
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Auto-Post Discord
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Sistem otomatis kirim pesan Discord multi-akun dengan typing delay human 10–20 detik, multi-server schedule, dan real-time monitor.
                </p>

                <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Multi-Akun &amp; Multi-Server Schedule</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Human Typing Delay Simulation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Otomatis Transaksi QRIS Instan</span>
                  </div>
                </div>
              </div>

              <a
                href={autoPostUrl}
                className="w-full py-4 px-6 rounded-full border-2 border-slate-900 bg-white hover:bg-slate-900 text-slate-900 hover:text-white font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-sm text-center"
              >
                <span>Auto Post</span>
                <span>→</span>
              </a>
            </div>

            <div className="rounded-[32px] bg-white border-2 border-blue-900 p-8 sm:p-9 flex flex-col justify-between shadow-[0_16px_36px_rgba(10,25,70,0.12)] hover:shadow-[0_22px_48px_rgba(10,25,70,0.18)] transition-all transform hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-900 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-900/30">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Segera Hadir
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Auto-Order System
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Sistem pemrosesan pesanan otomatis toko digital, checkout otomatis, integrasi katalog produk, dan notifikasi instan 24/7.
                </p>

                <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-900 shrink-0" />
                    <span>Instant Order Checkout &amp; Fulfillment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-900 shrink-0" />
                    <span>Automated Invoice &amp; Stock Sync</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-900 shrink-0" />
                    <span>Multi-Gateway Payment Integration</span>
                  </div>
                </div>
              </div>

              <a
                href={autoOrderUrl}
                className="w-full py-4 px-6 rounded-full border-2 border-blue-900 bg-white hover:bg-blue-900 text-blue-900 hover:text-white font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-sm text-center"
              >
                <span>Auto order</span>
                <span>→</span>
              </a>
            </div>

          </div>

        </div>
      </main>

      <section id="leaderboard" className="bg-gradient-to-b from-[#08184f] to-black text-white py-14 px-4 sm:px-6 lg:px-8 border-t border-blue-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-800/40 text-xs font-semibold text-cyan-400 mb-2">
              <Trophy className="w-3.5 h-3.5" />
              <span>Leaderboard Platform</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Pengguna Paling Aktif
            </h2>
            <p className="text-blue-200/70 text-xs mt-1">
              Berdasarkan total transaksi di ekosistem Nexus Store.
            </p>
          </div>

          {leaderboard.length === 0 ? (
            <div className="text-center py-10 rounded-2xl bg-blue-950/40 border border-blue-900/40">
              <Trophy className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <p className="text-xs text-blue-200/60">Belum ada data leaderboard.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {leaderboard.map((entry, i) => (
                <div
                  key={entry.user_id || i}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-blue-950/50 border border-blue-900/40 hover:border-blue-500/40 transition-all text-left"
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                      i === 0
                        ? 'bg-amber-400 text-black shadow-md'
                        : i === 1 || i === 2
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-950 text-blue-300 border border-blue-900'
                    }`}
                  >
                    {i + 1}
                  </span>
                  {entry.avatar_url ? (
                    <img
                      src={entry.avatar_url}
                      alt={entry.name || 'User'}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full border border-blue-700/50 object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-blue-900/60 border border-blue-700/40 flex items-center justify-center text-cyan-300 font-bold shrink-0 text-xs">
                      {(entry.name || 'U')[0].toUpperCase()}
                    </div>
                  )}
                  <span className="font-semibold text-white truncate text-xs sm:text-sm">{entry.name || 'Pengguna'}</span>
                  <span className="ml-auto font-mono font-bold text-cyan-400 text-xs shrink-0">
                    Rp {Number(entry.total_spend).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="bg-black border-t border-blue-950 py-7 px-4 sm:px-6 lg:px-8 text-center text-xs text-blue-300/60">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Nexus Store" className="w-5 h-5 object-contain drop-shadow" />
            <span className="font-bold text-white">Nexus Store</span>
            <span>&copy; {new Date().getFullYear()} Digital Solutions Hub</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={autoPostUrl} className="hover:text-cyan-400 transition-colors">Auto Post</a>
            <a href={autoOrderUrl} className="hover:text-cyan-400 transition-colors">Auto Order</a>
            <a href="#leaderboard" className="hover:text-cyan-400 transition-colors">Leaderboard</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
