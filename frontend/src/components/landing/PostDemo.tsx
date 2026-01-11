import { useState, useEffect } from "react";

/**
 * PostDemo - Auto-cycling LinkedIn post previews for the landing page
 * Shows dummy generated posts in a loop to demonstrate the product
 */

// Dummy posts data - showcasing different types of viral content
const DEMO_POSTS = [
  {
    author: "Sarah Chen",
    title: "Founder & CEO at TechVentures",
    avatar: "SC",
    hook: "I fired my content team. Then hired 5 AI agents instead.",
    body: `Here's what happened in 30 days:

→ Content output: 3x increase
→ Engagement rate: +287%
→ Time spent writing: 0 hours

The AI doesn't sleep. Doesn't ask for raises. Doesn't miss deadlines.

But here's what surprised me most:

The posts sound MORE human than before.

Because these agents don't just write. They:
• Analyze my best-performing content
• Study my audience's pain points
• Match my exact voice and tone

The future of content isn't human vs AI.
It's human WITH AI.`,
    cta: "Want to try it? Link in comments 👇",
    hashtags: ["AI", "ContentMarketing", "LinkedInGrowth", "Startup"],
    likes: 1247,
    comments: 89,
    qualityScore: 9.2,
    impressions: "45K - 120K",
    engagement: "4.8%"
  },
  {
    author: "Marcus Johnson",
    title: "Engineering Manager @ Google",
    avatar: "MJ",
    hook: "Stop writing LinkedIn posts. Start engineering them.",
    body: `I used to spend 2 hours crafting a single post.

Now I spend 2 minutes.

The secret? A 5-agent AI system that:

1️⃣ VALIDATES your idea (before you waste time)
2️⃣ STRATEGIZES the best angle
3️⃣ WRITES multiple hook variations
4️⃣ OPTIMIZES for the algorithm
5️⃣ PREDICTS performance metrics

It's like having a team of content experts.
Working 24/7.
For a fraction of the cost.

My results after 60 days:
• 500% more impressions
• 12 viral posts (10K+ engagement)
• 3 job offers (didn't even ask)`,
    cta: "The tool that changed my LinkedIn game ↓",
    hashtags: ["Engineering", "AI", "PersonalBranding", "CareerGrowth"],
    likes: 892,
    comments: 156,
    qualityScore: 8.9,
    impressions: "32K - 85K",
    engagement: "5.2%"
  },
  {
    author: "Priya Patel",
    title: "Product Designer | Ex-Meta",
    avatar: "PP",
    hook: "I was mass applying to jobs. Zero callbacks. Then I did this →",
    body: `I changed ONE thing about my approach:

Started posting on LinkedIn. Consistently.

But not just any posts.

Posts that were:
✓ Strategically timed
✓ Hook-optimized
✓ Algorithm-friendly
✓ Authentically ME

The result?

Week 1: 50 profile views
Week 4: 500 profile views
Week 8: 5 interview requests

I didn't apply to any of them.
They found ME.

The difference? I stopped job hunting.
And started personal branding.`,
    cta: "Your content strategy matters. Start today.",
    hashtags: ["JobSearch", "PersonalBrand", "Design", "CareerAdvice"],
    likes: 2341,
    comments: 234,
    qualityScore: 9.5,
    impressions: "78K - 200K",
    engagement: "6.1%"
  }
];

export function PostDemo() {
  const [currentPostIndex, setCurrentPostIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const currentPost = DEMO_POSTS[currentPostIndex];

  // Auto-cycle through posts every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPostIndex((prev) => (prev + 1) % DEMO_POSTS.length);
        setIsTransitioning(false);
      }, 300);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  // Manual navigation
  const goToPost = (index: number) => {
    if (index === currentPostIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPostIndex(index);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="dark bg-[#0B0E10] text-white font-display overflow-x-hidden">
      <style>{`
        .glass-panel {
          background: rgba(17, 22, 24, 0.6);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>

      <section className="py-24 px-4 md:px-8 relative">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[500px] bg-[#0db9f2]/5 blur-[150px] rounded-full pointer-events-none z-0"></div>

        {/* Consistent Container Width */}
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Live Demo
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              See It{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0db9f2] to-cyan-300">
                In Action
              </span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Real posts. Real results. Watch our AI agents craft viral LinkedIn content.
            </p>
          </div>

          {/* Demo Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Quality Metrics */}
            <div className="space-y-5 order-2 lg:order-1">
              {/* AI Analysis Card */}
              <div className={`glass-panel rounded-2xl p-6 transition-all duration-300 ${isTransitioning ? 'opacity-50 scale-[0.98]' : 'opacity-100 scale-100'}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-10 rounded-xl bg-[#0db9f2]/20 border border-[#0db9f2]/40 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#0db9f2]">analytics</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">AI Quality Analysis</h3>
                    <p className="text-xs text-gray-400">Real-time content scoring</p>
                  </div>
                </div>
                
                {/* Score Display */}
                <div className="flex items-center gap-6 mb-6">
                  <div className="relative size-24">
                    <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                      <path 
                        className="text-white/10" 
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5"
                      />
                      <path 
                        className="text-[#0db9f2] drop-shadow-[0_0_10px_rgba(13,185,242,0.6)]" 
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeDasharray={`${currentPost.qualityScore * 10}, 100`}
                        strokeLinecap="round" 
                        strokeWidth="2.5"
                      />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                      <div className="text-2xl font-bold text-white">{currentPost.qualityScore}</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-widest">/10</div>
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Hook Strength</span>
                        <span className="text-white font-mono">9.4</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '94%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Brand Voice Match</span>
                        <span className="text-white font-mono">9.1</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 rounded-full" style={{ width: '91%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Predicted Performance */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0B0E10]/60 rounded-xl p-4 text-center border border-white/5">
                    <div className="text-xl font-bold text-white font-mono">{currentPost.impressions}</div>
                    <div className="text-xs text-gray-400 mt-1">Predicted Impressions</div>
                  </div>
                  <div className="bg-[#0B0E10]/60 rounded-xl p-4 text-center border border-white/5">
                    <div className="text-xl font-bold text-[#0db9f2] font-mono">{currentPost.engagement}</div>
                    <div className="text-xs text-gray-400 mt-1">Est. Engagement</div>
                  </div>
                </div>
              </div>

              {/* Agent Status */}
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-emerald-400 text-sm">check_circle</span>
                  <span className="text-sm text-emerald-400 font-medium">All 5 agents completed</span>
                </div>
                <div className="flex gap-2">
                  {['Validator', 'Strategist', 'Writer', 'Visual', 'Optimizer'].map((agent, i) => (
                    <div 
                      key={agent}
                      className="flex-1 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Post Navigation Dots */}
              <div className="flex justify-center gap-3">
                {DEMO_POSTS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToPost(index)}
                    className={`size-2.5 rounded-full transition-all duration-300 ${
                      index === currentPostIndex 
                        ? 'bg-[#0db9f2] scale-125 shadow-[0_0_10px_rgba(13,185,242,0.5)]' 
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: LinkedIn Post Preview */}
            <div className={`order-1 lg:order-2 transition-all duration-300 ${isTransitioning ? 'opacity-50 scale-[0.98]' : 'opacity-100 scale-100'}`}>
              <div className="glass-panel rounded-2xl overflow-hidden">
                {/* Post Header */}
                <div className="p-4 border-b border-white/5 flex items-center gap-3">
                  <div className="size-12 rounded-full bg-gradient-to-br from-[#0db9f2]/80 to-[#0db9f2] flex items-center justify-center text-[#0B0E10] font-bold text-sm">
                    {currentPost.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">{currentPost.author}</div>
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      {currentPost.title} • Just now • 
                      <span className="material-symbols-outlined text-[12px]">public</span>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">more_horiz</span>
                  </button>
                </div>

                {/* Post Content */}
                <div className="p-5 max-h-[400px] overflow-y-auto">
                  <div className="whitespace-pre-line text-sm leading-relaxed">
                    <span className="font-bold text-white text-base">{currentPost.hook}</span>
                    {"\n\n"}
                    <span className="text-gray-300">{currentPost.body}</span>
                    {"\n\n"}
                    <span className="font-semibold text-white">{currentPost.cta}</span>
                    {"\n\n"}
                    <span className="text-[#0db9f2]">
                      {currentPost.hashtags.map(t => `#${t}`).join(" ")}
                    </span>
                  </div>
                </div>

                {/* Engagement Stats */}
                <div className="px-5 py-3 border-t border-white/5">
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <span className="inline-flex">👍 ❤️ 🎉</span>
                      <span className="text-white">{currentPost.likes.toLocaleString()}</span>
                    </span>
                    <span>{currentPost.comments} comments</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 pt-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors text-sm">
                      <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                      Like
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors text-sm">
                      <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
                      Comment
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors text-sm">
                      <span className="material-symbols-outlined text-[18px]">repeat</span>
                      Repost
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors text-sm">
                      <span className="material-symbols-outlined text-[18px]">send</span>
                      Send
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Generated Badge */}
              <div className="flex justify-center mt-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0db9f2]/10 border border-[#0db9f2]/30 text-[#0db9f2] text-xs font-medium">
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  Generated by GhostWriterAI in 12 seconds
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PostDemo;
