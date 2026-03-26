import { useState, useEffect, useRef } from "react";
import {
  Dumbbell, Zap, Users, TrendingDown, Clock, Star, MapPin, Phone, Menu, X,
  ChevronDown, ArrowRight, CheckCircle, Flame,
  Shield, Trophy, Heart, Play, MessageCircle
} from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";


// ─── Smooth scroll hook ───────────────────────────────────────────────────────
function useScrollAnimation() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useScrollAnimation();
  return (
    <div ref={ref} className={className}
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV = ["About", "Facilities", "Gallery", "Pricing", "Reviews", "Contact"];

const FACILITIES = [
  { icon: Dumbbell, label: "Strength Training", desc: "Olympic bars, free weights & squat racks for serious lifters." },
  { icon: Zap, label: "Cardio Zone", desc: "Treadmills, bikes & rowers with built-in performance tracking." },
  { icon: Users, label: "Personal Training", desc: "Certified coaches crafting programs tailored just for you." },
  { icon: TrendingDown, label: "Weight Loss", desc: "Science-backed fat-loss programs with nutritional guidance." },
  { icon: Clock, label: "Flexible Timings", desc: "Early mornings to late evenings — we fit your schedule." },
  { icon: Shield, label: "Clean & Safe", desc: "Sanitised equipment, CCTV security & locker rooms." },
];

const REVIEWS = [
  { name: "Arjun Krishnamurthy", rating: 5, time: "2 weeks ago", text: "Best gym in Thanjavur! The equipment is top-notch and the space is always clean and well-maintained. The trainers are super professional." },
  { name: "Priya Sundaram", rating: 5, time: "1 month ago", text: "Great trainers and a very motivating environment. I've lost 8 kg in 3 months and I couldn't be happier. Highly recommend Ko Fitness!" },
  { name: "Muthukumar Raja", rating: 5, time: "3 weeks ago", text: "Top-quality equipment and incredibly friendly staff. The neon lighting and vibe makes every workout feel energetic. Worth every rupee!" },
  { name: "Deepika Anand", rating: 5, time: "1 month ago", text: "Perfect for beginners! I was nervous at first but the trainers made me feel so comfortable. Amazing transformation in just 2 months." },
  { name: "Karthick Selvam", rating: 5, time: "2 months ago", text: "Premium gym experience at a great price. Modern machines, air-conditioned floors, and a very clean atmosphere. Love this place!" },
];

const PLANS = [
  { name: "Starter", price: "799", period: "month", color: "from-slate-700 to-slate-800", accent: "#38bdf8", perks: ["Full gym access", "Locker room", "Basic assessment", "Group cardio classes"] },
  { name: "Pro", price: "1,399", period: "month", color: "from-blue-700 to-cyan-700", accent: "#06b6d4", perks: ["Everything in Starter", "2 PT sessions/month", "Diet plan", "Body composition analysis", "Priority access"], popular: true },
  { name: "Elite", price: "2,199", period: "month", color: "from-violet-700 to-purple-800", accent: "#a855f7", perks: ["Everything in Pro", "Unlimited PT sessions", "Monthly health report", "Supplement guidance", "VIP locker"] },
];

const GALLERY_IMAGES = [
  { label: "Main Floor", bg: "bg-gradient-to-br from-blue-900 via-slate-800 to-cyan-900", icon: Dumbbell, span: "col-span-2 row-span-2" },
  { label: "Cardio Zone", bg: "bg-gradient-to-br from-cyan-900 via-teal-800 to-slate-900", icon: Zap, span: "" },
  { label: "Free Weights", bg: "bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900", icon: Trophy, span: "" },
  { label: "Personal Training", bg: "bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900", icon: Users, span: "" },
  { label: "Recovery Zone", bg: "bg-gradient-to-br from-teal-900 via-cyan-900 to-blue-900", icon: Heart, span: "" },
  { label: "Evening Vibe", bg: "bg-gradient-to-br from-violet-900 via-purple-900 to-slate-900", icon: Flame, span: "col-span-2" },
];

// ─── Components ───────────────────────────────────────────────────────────────
function Stars({ n = 5 }) {
  return <div className="flex gap-0.5">{Array.from({ length: n }).map((_, i) => <Star key={i} size={14} fill="#facc15" color="#facc15" />)}</div>;
}

function GoogleG() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48">
      <path fill="#4285F4" d="M45.1 24.5c0-1.5-.1-3-.4-4.5H24v8.5h11.9c-.5 2.8-2.1 5.1-4.5 6.7v5.5h7.3c4.3-3.9 6.4-9.7 6.4-16.2z" />
      <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.3-5.5c-2 1.4-4.6 2.2-7.2 2.2-5.6 0-10.3-3.8-12-8.9H4.6v5.7C8.1 41.7 15.5 46 24 46z" />
      <path fill="#FBBC05" d="M12 28.5c-.4-1.3-.7-2.6-.7-4s.3-2.7.7-4v-5.7H4.6C3 17.9 2 20.8 2 24s1 6.1 2.6 9.2L12 28.5z" />
      <path fill="#EA4335" d="M24 11.2c3.1 0 5.9 1.1 8.1 3.2l6.1-6.1C34.9 4.8 29.9 2.5 24 2.5 15.5 2.5 8.1 6.8 4.6 13.3l7.4 5.7c1.7-5.1 6.4-7.8 12-7.8z" />
    </svg>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function KoFitnessGym() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="bg-[#060b14] text-white font-sans overflow-x-hidden" style={{ fontFamily: "'Barlow', 'Rajdhani', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500;600;700;800;900&family=Barlow+Condensed:wght@700;800;900&display=swap');
        :root {
          --neon: #00d4ff;
          --neon2: #7c3aed;
          --accent: #0891b2;
        }
        * { scroll-behavior: smooth; }
        .neon-text { color: var(--neon); text-shadow: 0 0 20px #00d4ff88, 0 0 40px #00d4ff44; }
        .neon-border { border: 1px solid #00d4ff44; box-shadow: 0 0 20px #00d4ff18, inset 0 0 20px #00d4ff08; }
        .glass { background: rgba(255,255,255,0.04); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); }
        .neon-btn { background: linear-gradient(135deg, #0891b2, #06b6d4); box-shadow: 0 0 24px #00d4ff55; transition: all 0.3s; }
        .neon-btn:hover { box-shadow: 0 0 40px #00d4ffaa; transform: translateY(-2px); }
        .ghost-btn { border: 1px solid #00d4ff88; color: #00d4ff; background: transparent; transition: all 0.3s; }
        .ghost-btn:hover { background: #00d4ff18; box-shadow: 0 0 20px #00d4ff44; }
        .card-hover { transition: all 0.35s cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-6px); border-color: #00d4ff55; box-shadow: 0 20px 60px rgba(0,212,255,0.15); }
        .gallery-item:hover .gallery-overlay { opacity: 1; }
        .gallery-item:hover img, .gallery-item:hover .gallery-mock { transform: scale(1.07); }
        .gallery-mock { transition: transform 0.4s ease; }
        .gallery-overlay { opacity: 0; transition: opacity 0.3s; }
        .hero-grid { background-image: linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px); background-size: 50px 50px; }
        .stripe-animate { background: repeating-linear-gradient(135deg, transparent, transparent 10px, rgba(0,212,255,0.03) 10px, rgba(0,212,255,0.03) 20px); }
        .popular-badge { background: linear-gradient(135deg, #06b6d4, #7c3aed); }
        .whatsapp-float { position: fixed; bottom: 24px; right: 24px; z-index: 9999; }
        .condensed { font-family: 'Barlow Condensed', sans-serif; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "glass py-3 shadow-2xl" : "py-5 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("hero")}>
            <div className="w-10 h-10 rounded-xl neon-btn flex items-center justify-center">
              <Dumbbell size={20} className="text-white" />
            </div>
            <div>
              <div className="condensed text-xl font-900 tracking-wider neon-text">KO FITNESS</div>
              <div className="text-[9px] tracking-[0.25em] text-slate-400 uppercase -mt-0.5">GYM · THANJAVUR</div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {NAV.map(n => (
              <button key={n} onClick={() => scrollTo(n.toLowerCase())}
                className="text-slate-300 hover:text-cyan-400 text-sm font-500 tracking-wide transition-colors duration-200 hover:drop-shadow-[0_0_8px_#00d4ff]">
                {n}
              </button>
            ))}
            <button onClick={() => scrollTo("pricing")} className="neon-btn px-5 py-2 rounded-full text-sm font-700 text-white">
              Join Now
            </button>
          </div>

          <button className="lg:hidden text-cyan-400" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden glass mt-2 mx-4 rounded-2xl p-6 flex flex-col gap-4">
            {NAV.map(n => (
              <button key={n} onClick={() => scrollTo(n.toLowerCase())}
                className="text-left text-slate-200 font-500 text-lg hover:text-cyan-400 transition-colors">
                {n}
              </button>
            ))}
            <button onClick={() => scrollTo("pricing")} className="neon-btn px-6 py-3 rounded-full text-sm font-700 text-white mt-2">
              Join Now
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020a18] via-[#060b14] to-[#0a0618]" />
        <div className="absolute inset-0 hero-grid opacity-60" />
        <div className="absolute inset-0 stripe-animate" />

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full" style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 65%)" }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-8" style={{ animationDelay: "0s" }}>
            <Star size={14} fill="#facc15" color="#facc15" />
            <span className="text-sm text-slate-300">5.0 Rating · 209 Google Reviews · Open Now</span>
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </div>

          {/* Heading */}
          <h1 className="condensed text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-900 uppercase leading-none mb-6">
            <span className="block text-white" style={{ letterSpacing: "-0.02em" }}>TRANSFORM</span>
            <span className="block neon-text" style={{ letterSpacing: "-0.02em" }}>YOUR BODY</span>
            <span className="block text-white" style={{ letterSpacing: "-0.02em" }}>AT KO FITNESS</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-300">
            Thanjavur's most energetic fitness destination. Unleash your strength, accelerate your fat loss, and build the physique you've always dreamed of — with professional guidance every step of the way.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button onClick={() => scrollTo("pricing")} className="neon-btn px-10 py-4 rounded-full text-base font-700 text-white flex items-center justify-center gap-2">
              Join Now <ArrowRight size={18} />
            </button>
            <a href="https://maps.google.com/?q=Ko+Fitness+Gym+Thanjavur" target="_blank" rel="noreferrer"
              className="ghost-btn px-10 py-4 rounded-full text-base font-600 flex items-center justify-center gap-2">
              <MapPin size={18} /> Get Directions
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[["500+", "Active Members"], ["5.0★", "Google Rating"], ["10+", "Expert Trainers"], ["3+", "Years Strong"]].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="condensed text-3xl font-900 neon-text">{v}</div>
                <div className="text-slate-500 text-xs tracking-widest uppercase">{l}</div>
              </div>
            ))}
          </div>

          {/* Scroll hint */}
          <button onClick={() => scrollTo("about")} className="mt-16 mx-auto flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors animate-bounce">
            <span className="text-xs tracking-widest uppercase">Explore</span>
            <ChevronDown size={20} />
          </button>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060b14] to-[#080d18]" />
        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-6">
              About Ko Fitness
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase mb-6 leading-tight">
              WHERE GOALS<br /><span className="neon-text">BECOME REALITY</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              Nestled on the 3rd floor of Reliance Trends, Thanjavur, Ko Fitness Gym is engineered for people who are serious about change. Whether you're picking up your first weight or training for competition, our world-class facility and coaching team are here to take you further.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              With 209 five-star Google reviews and a 5.0 rating, we aren't just a gym — we're a transformation community trusted by hundreds across Thanjavur.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Certified Trainers", "Premium Equipment", "Beginner Friendly", "Advanced Programs", "Air-Conditioned", "Open till 10:30 PM"].map(f => (
                <div key={f} className="flex items-center gap-3 text-slate-300 text-sm font-500">
                  <CheckCircle size={16} className="text-cyan-400 shrink-0" /> {f}
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden neon-border bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950 flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="w-28 h-28 mx-auto rounded-3xl neon-btn flex items-center justify-center mb-6" style={{ boxShadow: "0 0 60px #00d4ff55" }}>
                    <Dumbbell size={56} className="text-white" />
                  </div>
                  <div className="condensed text-7xl font-900 neon-text">KO</div>
                  <div className="condensed text-2xl font-700 text-white tracking-widest">FITNESS GYM</div>
                  <div className="text-slate-400 text-sm mt-3 tracking-widest uppercase">Thanjavur, Tamil Nadu</div>
                  <div className="mt-6 flex justify-center">
                    <Stars />&nbsp;<Stars />
                  </div>
                  <div className="text-slate-300 text-sm mt-2">5.0 · 209 Reviews</div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 glass px-6 py-4 rounded-2xl neon-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-400 text-xs font-700">OPEN</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-600">Open Now</div>
                    <div className="text-slate-400 text-xs">Closes at 10:30 PM</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FACILITIES ── */}
      <section id="facilities" className="py-24 bg-gradient-to-b from-[#080d18] to-[#060b14]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-4">
              What We Offer
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase text-white">
              WORLD-CLASS <span className="neon-text">FACILITIES</span>
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((f, i) => (
              <AnimatedSection key={f.label} delay={i * 0.08}>
                <div className="glass neon-border rounded-2xl p-7 card-hover h-full">
                  <div className="w-14 h-14 rounded-2xl mb-5 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0891b2, #06b6d4)", boxShadow: "0 0 20px #00d4ff44" }}>
                    <f.icon size={26} className="text-white" />
                  </div>
                  <h3 className="condensed text-xl font-800 uppercase text-white mb-2">{f.label}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-24 bg-[#060b14]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-4">
              Inside Ko Fitness
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase text-white">
              FEEL THE <span className="neon-text">ENERGY</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-3 grid-rows-2 gap-4 h-[520px]">
            {GALLERY_IMAGES.map((img, i) => (
              <div key={img.label} className={`gallery-item relative rounded-2xl overflow-hidden cursor-pointer ${img.span}`}>
                <div className={`gallery-mock w-full h-full ${img.bg} flex items-center justify-center`}>
                  <div className="text-center">
                    <img.icon size={i === 0 ? 72 : 40} className="mx-auto opacity-30 text-cyan-300" />
                    <div className="condensed text-white/20 font-800 text-lg mt-3 uppercase tracking-wider">{img.label}</div>
                  </div>
                  {/* Neon scan line effect */}
                  <div className="absolute inset-0 opacity-20" style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.03) 2px, rgba(0,212,255,0.03) 4px)" }} />
                </div>
                <div className="gallery-overlay absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto rounded-full neon-btn flex items-center justify-center mb-2">
                      <Play size={18} className="text-white ml-0.5" />
                    </div>
                    <div className="condensed text-white font-800 uppercase text-sm tracking-widest">{img.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-24 bg-gradient-to-b from-[#060b14] to-[#08101a]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-4">
              Membership Plans
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase text-white">
              CHOOSE YOUR <span className="neon-text">PLAN</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">Transparent pricing. No hidden fees. Pick the membership that fits your goals.</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {PLANS.map((plan, i) => (
              <AnimatedSection key={plan.name} delay={i * 0.1}>
                <div className={`relative rounded-3xl p-8 h-full flex flex-col card-hover ${plan.popular ? "neon-border" : "glass border border-white/5"}`}
                  style={plan.popular ? { background: "rgba(0,212,255,0.04)", boxShadow: "0 0 60px rgba(0,212,255,0.1)" } : { background: "rgba(255,255,255,0.03)" }}>
                  {plan.popular && (
                    <div className="popular-badge absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full text-white text-xs font-700 tracking-widest uppercase">
                      Most Popular
                    </div>
                  )}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6`}>
                    <Trophy size={22} className="text-white" />
                  </div>
                  <div className="condensed text-2xl font-900 uppercase text-white mb-1">{plan.name}</div>
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-slate-400 text-sm">₹</span>
                    <span className="condensed text-5xl font-900" style={{ color: plan.accent }}>{plan.price}</span>
                    <span className="text-slate-400 text-sm mb-2">/{plan.period}</span>
                  </div>
                  <div className="flex-1 space-y-3 mb-8">
                    {plan.perks.map(p => (
                      <div key={p} className="flex items-start gap-3 text-slate-300 text-sm">
                        <CheckCircle size={15} style={{ color: plan.accent }} className="mt-0.5 shrink-0" /> {p}
                      </div>
                    ))}
                  </div>
                  <a href="tel:06383329371"
                    className="block text-center py-3.5 rounded-2xl font-700 text-sm transition-all duration-300 hover:-translate-y-1"
                    style={plan.popular
                      ? { background: `linear-gradient(135deg, ${plan.accent}, #7c3aed)`, boxShadow: `0 0 24px ${plan.accent}66`, color: "white" }
                      : { border: `1px solid ${plan.accent}55`, color: plan.accent }}>
                    Get Started
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE/AFTER ── */}
      <section className="py-20 bg-[#08101a]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-4">
              Real Transformations
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase text-white">
              BEFORE & <span className="neon-text">AFTER</span>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Suresh K.", weeks: "12 Weeks", lost: "-14 kg" },
              { name: "Kavitha M.", weeks: "16 Weeks", lost: "-11 kg" },
              { name: "Ravi T.", weeks: "10 Weeks", lost: "-9 kg" },
            ].map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.1}>
                <div className="glass neon-border rounded-2xl overflow-hidden card-hover">
                  <div className="grid grid-cols-2 h-48">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border-r border-white/5">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto rounded-full bg-slate-700 flex items-center justify-center mb-2">
                          <Heart size={24} className="text-slate-500" />
                        </div>
                        <div className="text-slate-500 text-xs font-700 uppercase tracking-widest">Before</div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-cyan-950 to-blue-950 flex items-center justify-center" style={{ boxShadow: "inset 0 0 30px rgba(0,212,255,0.1)" }}>
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto rounded-full bg-cyan-900/50 flex items-center justify-center mb-2" style={{ boxShadow: "0 0 20px #00d4ff44" }}>
                          <Flame size={24} className="text-cyan-400" />
                        </div>
                        <div className="text-cyan-400 text-xs font-700 uppercase tracking-widest">After</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <div className="text-white font-700">{t.name}</div>
                      <div className="text-slate-400 text-xs">{t.weeks} Program</div>
                    </div>
                    <div className="condensed text-2xl font-900 neon-text">{t.lost}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-24 bg-gradient-to-b from-[#08101a] to-[#060b14]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-4">
              Google Reviews
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase mb-4">
              WHAT MEMBERS <span className="neon-text">SAY</span>
            </h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <GoogleG />
              <div>
                <div className="flex items-center gap-2">
                  <span className="condensed text-4xl font-900 text-white">5.0</span>
                  <Stars />
                </div>
                <div className="text-slate-400 text-sm">Based on 209 reviews</div>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <AnimatedSection key={r.name} delay={i * 0.08}>
                <div className="glass neon-border rounded-2xl p-6 card-hover h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center font-800 text-white condensed text-lg"
                        style={{ background: `hsl(${i * 60 + 200}, 70%, 40%)` }}>
                        {r.name[0]}
                      </div>
                      <div>
                        <div className="text-white font-600 text-sm">{r.name}</div>
                        <div className="text-slate-500 text-xs">{r.time}</div>
                      </div>
                    </div>
                    <GoogleG />
                  </div>
                  <Stars n={r.rating} />
                  <p className="text-slate-300 text-sm leading-relaxed mt-4 flex-1">"{r.text}"</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMING ── */}
      <section className="py-16 bg-[#060b14]">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <div className="glass neon-border rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm font-700 uppercase tracking-widest">Open Now</span>
                  </div>
                  <h2 className="condensed text-4xl md:text-5xl font-900 uppercase text-white mb-2">GYM TIMINGS</h2>
                  <p className="text-slate-400">We're here whenever you're ready to grind.</p>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                  {[["Mon – Sat", "5:30 AM – 10:30 PM"], ["Sunday", "6:00 AM – 10:00 PM"], ["Morning", "5:30 AM – 12:00 PM"], ["Evening", "4:00 PM – 10:30 PM"]].map(([d, t]) => (
                    <div key={d} className="bg-white/5 rounded-2xl p-4">
                      <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">{d}</div>
                      <div className="condensed text-white font-800 text-lg">{t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CONTACT / MAP ── */}
      <section id="contact" className="py-24 bg-gradient-to-b from-[#060b14] to-[#08101a]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase mb-4">
              Find Us
            </div>
            <h2 className="condensed text-5xl md:text-6xl font-900 uppercase text-white">
              LOCATION & <span className="neon-text">CONTACT</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-10 items-stretch">
            <AnimatedSection>
              <div className="glass neon-border rounded-3xl p-8 h-full flex flex-col justify-between gap-8">
                <div>
                  <h3 className="condensed text-2xl font-900 uppercase text-white mb-6">Ko Fitness Gym</h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl neon-btn flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">Address</div>
                        <div className="text-slate-200 text-sm leading-relaxed">Building 3rd Floor, Reliance Trends,<br />Pudukkottai Rd, Natarajan Nagar,<br />Annai Sathya Nagar, Thanjavur,<br />Tamil Nadu 613005</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl neon-btn flex items-center justify-center shrink-0">
                        <Phone size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">Phone</div>
                        <a href="tel:06383329371" className="text-cyan-400 font-700 text-lg hover:underline">063833 29371</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center shrink-0">
                        <span className="text-white text-xs font-900">●</span>
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">Status</div>
                        <div className="text-green-400 font-700">Open · Closes at 10:30 PM</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:06383329371" className="neon-btn flex-1 py-3.5 rounded-2xl text-white font-700 text-sm text-center flex items-center justify-center gap-2">
                    <Phone size={16} /> Call Now
                  </a>
                  <a href="https://share.google/tk46JvsFnpFHml2Xx" target="_blank" rel="noreferrer"
                    className="ghost-btn flex-1 py-3.5 rounded-2xl text-sm font-700 text-center flex items-center justify-center gap-2">
                    <MapPin size={16} color="#ef4444" fill="#ef4444" fillOpacity={0.2} />
                    <span className="text-red-500">Get Directions</span>
                  </a>

                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="glass neon-border rounded-3xl overflow-hidden h-full min-h-[400px]">
                <iframe
                  title="Ko Fitness Gym Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.5!2d79.1387!3d10.7870!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab89d6e7e2b71%3A0x3b1f0a9a3b8e2d3f!2sReliance+Trends%2C+Pudukkottai+Rd%2C+Thanjavur%2C+Tamil+Nadu+613005!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%" height="100%" style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)", minHeight: "400px" }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 relative overflow-hidden bg-[#08101a]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.08) 0%, transparent 70%)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <div className="condensed text-6xl md:text-8xl font-900 uppercase mb-6 leading-none">
              <span className="text-white">START YOUR</span><br />
              <span className="neon-text">FITNESS JOURNEY</span><br />
              <span className="text-white">TODAY</span>
            </div>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Stop waiting. The best time to start was yesterday. The second best time is right now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:06383329371" className="neon-btn px-12 py-5 rounded-full text-lg font-800 text-white flex items-center justify-center gap-3">
                <Phone size={20} /> Call Now — 063833 29371
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#040910] py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl neon-btn flex items-center justify-center">
                <Dumbbell size={18} className="text-white" />
              </div>
              <div>
                <div className="condensed font-900 neon-text tracking-widest">KO FITNESS GYM</div>
                <div className="text-slate-500 text-[10px] tracking-widest uppercase">Thanjavur, Tamil Nadu</div>
              </div>
            </div>
            <div className="flex gap-5">
              {[FaInstagram, FaFacebook, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 glass rounded-full flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:neon-border transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="text-slate-600 text-sm text-center">
              © 2025 Ko Fitness Gym. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* ── WHATSAPP FLOAT ── */}
      <a href="https://wa.me/916383329371?text=Hi%20Ko%20Fitness%20Gym!%20I%27m%20interested%20in%20membership." target="_blank" rel="noreferrer"
        className="whatsapp-float w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 4px 24px rgba(37,211,102,0.5)" }}
        title="Chat on WhatsApp">
        <MessageCircle size={26} className="text-white" />
      </a>
    </div>
  );
}
