export default function PulseVerseApp() {
  const features = [
    {
      title: 'AI Story Worlds',
      description: 'Creators build interactive universes where viewers influence the storyline in real time.'
    },
    {
      title: 'Live Crowd Control',
      description: 'Fans trigger challenges, vote on outcomes, and unlock hidden content during livestreams.'
    },
    {
      title: 'Creator AI Clones',
      description: 'Creators can sell personalized AI interactions, coaching, and fan experiences.'
    },
    {
      title: 'Skill-to-Earn',
      description: 'Users earn rewards through creativity, competitions, gaming, and audience engagement.'
    }
  ];

  const monetization = [
    'AI Creator Marketplace',
    'Interactive Livestream Purchases',
    'Digital Collectibles',
    'Premium Memberships',
    'Brand Partnerships',
    'Tournament Entry Fees'
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700/30 via-pink-500/20 to-cyan-500/20 blur-3xl" />

        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md">
            <span className="text-sm tracking-wide">The Future of Social Media</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            PulseVerse
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            An AI-powered interactive social universe where users create, compete, earn money, and control live content.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold text-lg hover:scale-105 transition-transform shadow-2xl">
              Launch App
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/30 bg-white/5 backdrop-blur-md font-semibold hover:bg-white/10 transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why People Will Get Addicted
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            PulseVerse combines entertainment, gaming, AI, and monetization into one immersive experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:scale-[1.02] transition-all shadow-2xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 mb-6 flex items-center justify-center text-2xl font-black">
                {index + 1}
              </div>

              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Demo Area */}
      <section className="px-6 py-20 bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border-y border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Viewers Don’t Just Watch.
              <span className="block text-cyan-400">They Control The Experience.</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              During livestreams, viewers can trigger events, vote on creator challenges, unlock story paths, and influence real-time outcomes.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span>1.2M viewers controlling a live challenge</span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-3 h-3 rounded-full bg-pink-400 animate-pulse" />
                <span>AI-generated alternate endings unlocked</span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
                <span>Fans earning rewards and digital collectibles</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-black/50 backdrop-blur-2xl p-6 shadow-[0_0_80px_rgba(168,85,247,0.3)]">
              <div className="rounded-3xl bg-gradient-to-br from-pink-500 to-purple-700 p-1">
                <div className="rounded-[1.5rem] bg-black p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-gray-400">LIVE NOW</p>
                      <h3 className="text-2xl font-bold">Zombie Escape Realm</h3>
                    </div>
                    <div className="px-4 py-2 rounded-full bg-red-500 text-sm font-bold animate-pulse">
                      LIVE
                    </div>
                  </div>

                  <div className="rounded-2xl h-64 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center mb-6 text-center p-6">
                    <div>
                      <div className="text-6xl mb-4">🎮</div>
                      <p className="text-xl font-semibold">Audience voting in progress...</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button className="w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 transition-colors font-bold text-lg">
                      Unlock Secret Ending
                    </button>

                    <div className="grid grid-cols-2 gap-4">
                      <button className="py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                        Spawn Challenge
                      </button>
                      <button className="py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                        Vote Outcome
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monetization */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Built To Make Massive Revenue
          </h2>
          <p className="text-gray-400 text-lg">
            Multiple monetization layers beyond traditional ads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {monetization.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl p-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:scale-105 transition-all"
            >
              <div className="text-5xl font-black text-purple-400 mb-4">
                0{index + 1}
              </div>
              <h3 className="text-2xl font-bold leading-snug">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-gray-500">
        <h3 className="text-3xl font-black mb-4 text-white">PulseVerse</h3>
        <p>The AI-powered social platform designed for the next generation.</p>
      </footer>
    </div>
  );
}
